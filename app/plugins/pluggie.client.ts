import { localStorageAdapter } from "@pluggie/sdk/client";
import { AUTH_STATE_KEY, type AuthState } from "../utils/auth-guard";

/** The one place the client is made, in the browser only: the server render has no localStorage. */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public;
  const client = createAppClient(
    {
      pluggieUrl: config.pluggieUrl,
      pluggieEnvironment: config.pluggieEnvironment,
      pluggiePublishableKey: config.pluggiePublishableKey,
    },
    localStorageAdapter(),
  );
  const state = useState<AuthState>(AUTH_STATE_KEY, () => ({ status: "loading" }));
  watchAuth(client.auth, (next) => {
    state.value = next;
  });
  return { provide: { pluggie: client } };
});
