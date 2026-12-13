import * as Sentry from '@sentry/node'
import { nodeProfilingIntegration } from '@sentry/profiling-node'

// Network identity keys the SDK filtered by default up to v10; v11 sends them unless denied.
const PII_DENY_KEYS = ['forwarded', '-ip', 'remote-', 'via', '-user']

if (process.env['SENTRY_DSN']) {
  Sentry.init({
    dataCollection: {
      cookies: false,
      databaseQueryData: false,
      frameContextLines: 5,
      genAI: { inputs: false, outputs: false },
      graphQL: { document: false, variables: false },
      httpBodies: [], // bodies are GraphQL documents and variables, like passwords on sign-in, which are excluded above too
      httpHeaders: {
        request: { deny: PII_DENY_KEYS },
        response: { deny: PII_DENY_KEYS },
      },
      mcp: { inputs: false, outputs: false },
      queues: false,
      stackFrameVariables: true,
      urlQueryParams: { deny: PII_DENY_KEYS },
      userInfo: false,
    } satisfies Sentry.ExhaustiveDataCollection,
    dsn: process.env['SENTRY_DSN'],
    integrations: [nodeProfilingIntegration()],
    profileLifecycle: 'trace',
    profileSessionSampleRate:
      process.env['NODE_ENV'] === 'development' ? 1.0 : 0.1,
    tracesSampleRate: process.env['NODE_ENV'] === 'development' ? 1.0 : 0.1,
  })
} else {
  console.warn('Sentry DSN not found, skipping Sentry initialization')
}
