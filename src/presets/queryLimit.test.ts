import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { ProcessGraphQLRequestBodyEvent } from 'postgraphile/grafserv'

import {
  QUERY_DEPTH_ERROR_CODE,
  QUERY_DEPTH_MAX,
  QUERY_ROW_ERROR_CODE,
  QUERY_ROW_MAX,
  QueryLimitPreset,
} from './queryLimit.ts'

const middleware = QueryLimitPreset.plugins?.[0]?.grafserv?.middleware
  ?.processGraphQLRequestBody as (
  next: () => unknown,
  event: ProcessGraphQLRequestBodyEvent,
) => unknown

const NEXT = Symbol('next')

const run = (query: string, variables?: Record<string, unknown>) =>
  middleware(() => NEXT, {
    body: { query, variableValues: variables },
  } as unknown as ProcessGraphQLRequestBodyEvent)

// Nests `a` fields `depth` levels deep.
const nested = (depth: number) =>
  `{ ${'a { '.repeat(depth - 1)}a${' }'.repeat(depth - 1)} }`

const rejects = (fn: () => unknown, errcode: string) =>
  assert.throws(fn, (error: unknown) => {
    const { extensions, message } = error as {
      extensions: Record<string, unknown>
      message: string
    }
    assert.ok(message)
    assert.equal(extensions['errcode'], errcode)
    assert.equal(extensions['statusCode'], 400)
    return true
  })

test('passes a shallow query', () => {
  assert.equal(run('{ allEvents(first: 10) { nodes { id } } }'), NEXT)
})

test('passes a query at the depth maximum and rejects one level more', () => {
  assert.equal(run(nested(QUERY_DEPTH_MAX)), NEXT)
  rejects(() => run(nested(QUERY_DEPTH_MAX + 1)), QUERY_DEPTH_ERROR_CODE)
})

test('counts depth through fragment spreads and inline fragments', () => {
  const chain = Array.from(
    { length: QUERY_DEPTH_MAX },
    (_, index) => `fragment F${index} on T { a { ...F${index + 1} } }`,
  ).join('\n')

  rejects(
    () => run(`{ ...F0 }\n${chain}\nfragment F${QUERY_DEPTH_MAX} on T { a }`),
    QUERY_DEPTH_ERROR_CODE,
  )
  rejects(
    () =>
      run(
        `{ ... on T { ${'a { '.repeat(QUERY_DEPTH_MAX)}a${' }'.repeat(QUERY_DEPTH_MAX)} } }`,
      ),
    QUERY_DEPTH_ERROR_CODE,
  )
})

test('does not hang on a fragment cycle', () => {
  assert.equal(
    run(
      '{ ...A }\nfragment A on T { a { ...B } }\nfragment B on T { b { ...A } }',
    ),
    NEXT,
  )
})

test('rejects a first literal over the maximum', () => {
  assert.equal(run(`{ allEvents(first: ${QUERY_ROW_MAX}) { id } }`), NEXT)
  rejects(
    () => run(`{ allEvents(first: ${QUERY_ROW_MAX + 1}) { id } }`),
    QUERY_ROW_ERROR_CODE,
  )
  rejects(
    () => run(`{ allEvents(last: ${QUERY_ROW_MAX + 1}) { id } }`),
    QUERY_ROW_ERROR_CODE,
  )
})

test('rejects a first variable over the maximum', () => {
  const query = 'query ($n: Int) { allEvents(first: $n) { id } }'

  assert.equal(run(query, { n: QUERY_ROW_MAX }), NEXT)
  assert.equal(run(query), NEXT)
  rejects(() => run(query, { n: QUERY_ROW_MAX + 1 }), QUERY_ROW_ERROR_CODE)
})

test('passes an introspection query', () => {
  assert.equal(
    run(
      `query IntrospectionQuery { __schema { types { ...FullType } } }
      fragment FullType on __Type { fields { type { ...TypeRef } } }
      fragment TypeRef on __Type { ofType { ofType { ofType { ofType { ofType { ofType { ofType { ofType { ofType { ofType { ofType { ofType { name } } } } } } } } } } } } }`,
    ),
    NEXT,
  )
})

test('lets an unparseable request through', () => {
  assert.equal(run('{ '), NEXT)
})
