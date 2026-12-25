import type { PluggieClient } from "@pluggie/sdk/client";
import { AUTH_STATE_KEY, type AuthState } from "../utils/auth-guard";

/** The auth state, which follows `auth.onChange` (loading on the server), and the client for handlers. */
export function useAuth() {
  const nuxtApp = useNuxtApp();
  const state = useState<AuthState>(AUTH_STATE_KEY, () => ({ status: "loading" }));
  const user = computed(() => (state.value.status === "signed-in" ? state.value.user : null));

  /** The client exists in the browser only: call this from handlers and `onMounted`, never in a server render. */
  function client(): PluggieClient {
    if (import.meta.server) throw new Error("The Pluggie client exists only in the browser");
    return nuxtApp.$pluggie;
  }

  return { state, user, client };
}
