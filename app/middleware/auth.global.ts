/** The route guard: private pages send a visitor to sign-in, and sign-in sends a user home. */
export default defineNuxtRouteMiddleware((to) => {
  const { state } = useAuth();
  const target = redirectFor(state.value, to.path);
  if (target !== null) return navigateTo(target);
});
