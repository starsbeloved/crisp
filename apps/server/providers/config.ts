import * as env from '../env.ts';

/** Uses the shared env reader when available, without changing any provider API. */
export function providerConfig(): Record<string, string | undefined> {
  const reader = (env as unknown as { providerVariables?: () => Record<string, string> }).providerVariables;
  // Without the reader, only explicitly supplied process variables work.
  // Never duplicate reading the private env file in a provider adapter.
  return reader ? reader() : process.env;
}
