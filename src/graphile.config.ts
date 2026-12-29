import './instrument.ts'

import postgisPreset from '@graphile/postgis'
import type {} from 'grafserv/node'
import { PostGraphileAmberPreset } from 'postgraphile/presets/amber'
import { makePgService } from 'postgraphile/adaptors/pg'

import { getValidatedEnvironment } from './environment.ts'
import {
  grafastContext,
  grafservMaskError,
  isJwtEnabled,
  JWT_ALGORITHM,
  JWT_AUDIENCE,
  JWT_ISSUER,
  jwtSecretKey,
} from './graphile.ts'
import { EventConditionPreset } from './presets/eventCondition.ts'
import { ModerationPreset } from './presets/moderation.ts'
import { PasswordStrengthPreset } from './presets/passwordStrength.ts'
import { QueryLimitPreset } from './presets/queryLimit.ts'
import { TurnstilePreset } from './presets/turnstile.ts'

const ENVIRONMENT = getValidatedEnvironment([
  'POSTGRAPHILE_CONNECTION',
  'POSTGRAPHILE_SCHEMA',
] as const)
const ENVIRONMENT_DEVELOPMENT = process.env['GRAPHILE_ENV'] === 'development'
const OWNER_CONNECTION = process.env['POSTGRAPHILE_OWNER_CONNECTION']
const SCHEMA_NAME = ENVIRONMENT.POSTGRAPHILE_SCHEMA

const preset: GraphileConfig.Preset = {
  extends: [
    PostGraphileAmberPreset,
    QueryLimitPreset,
    TurnstilePreset,
    PasswordStrengthPreset,
    ModerationPreset,
    EventConditionPreset,
    postgisPreset,
  ],
  gather: {
    installWatchFixtures: Boolean(OWNER_CONNECTION), // needs a superuser, so without one the database has to bring the event triggers itself
    ...(isJwtEnabled ? { pgJwtTypes: [`${SCHEMA_NAME}.jwt`] } : {}),
  },
  grafast: {
    context: grafastContext,
    explain: ENVIRONMENT_DEVELOPMENT,
  },
  grafserv: {
    maskError: grafservMaskError,
    port: Number(process.env['POSTGRAPHILE_PORT']) || 5678,
    watch: true, // without it, a migration applied after startup leaves the GraphQL schema stale until restart, also in production
  },
  pgServices: [
    makePgService({
      connectionString: ENVIRONMENT.POSTGRAPHILE_CONNECTION,
      poolConfig: {
        statement_timeout: 3000,
      },
      schemas: [SCHEMA_NAME],
      ...(OWNER_CONNECTION
        ? { superuserConnectionString: OWNER_CONNECTION }
        : {}),
    }),
  ],
  schema: {
    dontSwallowErrors: !ENVIRONMENT_DEVELOPMENT,
    pgForbidSetofFunctionsToReturnNull: true,
    retryOnInitFail: true, // required to prevent postgraphile from caching a connection failure and never completing startup
    ...(isJwtEnabled && jwtSecretKey
      ? {
          pgJwtSecret: jwtSecretKey,
          pgJwtSignOptions: {
            algorithm: JWT_ALGORITHM,
            audience: JWT_AUDIENCE,
            issuer: JWT_ISSUER,
          },
        }
      : {}),
  },
}

export default preset
