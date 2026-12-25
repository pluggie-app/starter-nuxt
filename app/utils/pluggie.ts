import { createPluggieClient, type PluggieClient, type SessionStorage } from "@pluggie/sdk/client";
import { readConfig, type PublicConfig } from "./config";

/** Makes the client from the public runtime config. The `fetch` is injectable for tests. */
export function createAppClient(
  config: PublicConfig,
  storage: SessionStorage,
  fetchImpl?: typeof fetch,
): PluggieClient {
  return createPluggieClient({ ...readConfig(config), storage, fetch: fetchImpl });
}
