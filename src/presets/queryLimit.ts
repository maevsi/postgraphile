import { Kind } from 'graphql'
import type { FragmentDefinitionNode, SelectionSetNode } from 'graphql'
import { SafeError } from 'postgraphile/grafast'

import { resolveOperation } from './graphqlOperation.ts'

// The deepest query of vibetype, `EventAttendance`, is 8 fields deep; the margin leaves room for new client queries.
export const QUERY_DEPTH_MAX = 11
export const QUERY_DEPTH_ERROR_CODE = 'VTQDL'
// The largest page size of vibetype is `ITEMS_PER_PAGE_COMPLETE`, 1000, used by the contact import.
export const QUERY_ROW_MAX = 1000
export const QUERY_ROW_ERROR_CODE = 'VTQRL'

const ROW_ARGUMENT_NAMES = new Set(['first', 'last'])

const rowLimitError = () =>
  new SafeError(`Requested row count exceeds the maximum of ${QUERY_ROW_MAX}`, {
    errcode: QUERY_ROW_ERROR_CODE,
    statusCode: 400,
  })

// Returns the field depth of a selection set and throws when a `first` or `last` argument exceeds the row maximum.
// Validation has not run when this does, so a fragment cycle is possible; a fragment met again while it is being measured counts as 0, which ends the recursion.
// A fragment's depth does not depend on where it is spread, so it is measured once; without that, a chain of fragments that each spread the next one twice would take exponential time.
const inspectSelectionSet = (
  fragmentsByName: ReadonlyMap<string, FragmentDefinitionNode>,
  variables: Record<string, unknown>,
  selectionSet: SelectionSetNode,
  fragmentDepths: Map<string, number>,
): number => {
  let depth = 0

  for (const selection of selectionSet.selections) {
    switch (selection.kind) {
      case Kind.FIELD: {
        // Introspection is bounded by the schema and GraphiQL's query nests deeper than the maximum.
        if (selection.name.value.startsWith('__')) break

        for (const argument of selection.arguments ?? []) {
          if (!ROW_ARGUMENT_NAMES.has(argument.name.value)) continue

          const value =
            argument.value.kind === Kind.INT
              ? Number.parseInt(argument.value.value, 10)
              : argument.value.kind === Kind.VARIABLE
                ? variables[argument.value.name.value]
                : undefined

          if (typeof value === 'number' && value > QUERY_ROW_MAX) {
            throw rowLimitError()
          }
        }

        depth = Math.max(
          depth,
          1 +
            (selection.selectionSet
              ? inspectSelectionSet(
                  fragmentsByName,
                  variables,
                  selection.selectionSet,
                  fragmentDepths,
                )
              : 0),
        )
        break
      }
      case Kind.INLINE_FRAGMENT:
        depth = Math.max(
          depth,
          inspectSelectionSet(
            fragmentsByName,
            variables,
            selection.selectionSet,
            fragmentDepths,
          ),
        )
        break
      case Kind.FRAGMENT_SPREAD: {
        const fragmentName = selection.name.value
        const known = fragmentDepths.get(fragmentName)

        if (known !== undefined) {
          depth = Math.max(depth, known)
          break
        }

        const fragment = fragmentsByName.get(fragmentName)
        if (!fragment) break

        fragmentDepths.set(fragmentName, 0)
        const fragmentDepth = inspectSelectionSet(
          fragmentsByName,
          variables,
          fragment.selectionSet,
          fragmentDepths,
        )
        fragmentDepths.set(fragmentName, fragmentDepth)
        depth = Math.max(depth, fragmentDepth)
        break
      }
    }
  }

  return depth
}

const QueryLimitPlugin: GraphileConfig.Plugin = {
  name: 'QueryLimitPlugin',
  version: '0.0.0',
  grafserv: {
    middleware: {
      processGraphQLRequestBody(next, event) {
        const resolved = resolveOperation(event)

        // Grafserv's own validation rejects what cannot be resolved.
        if (!resolved) return next()

        const { variableValues: variables } = event.body
        const depth = inspectSelectionSet(
          new Map(
            resolved.document.definitions
              .filter(
                (definition): definition is FragmentDefinitionNode =>
                  definition.kind === Kind.FRAGMENT_DEFINITION,
              )
              .map((definition) => [definition.name.value, definition]),
          ),
          typeof variables === 'object' && variables !== null
            ? (variables as Record<string, unknown>)
            : {},
          resolved.operation.selectionSet,
          new Map(),
        )

        // Only a `SafeError` keeps its status code and extensions on the way out, and the error code lets clients show their own message, as they do for the `VT` codes of the database.
        if (depth > QUERY_DEPTH_MAX) {
          throw new SafeError(
            `Query depth exceeds the maximum of ${QUERY_DEPTH_MAX}`,
            { errcode: QUERY_DEPTH_ERROR_CODE, statusCode: 400 },
          )
        }

        return next()
      },
    },
  },
}

export const QueryLimitPreset: GraphileConfig.Preset = {
  plugins: [QueryLimitPlugin],
}
