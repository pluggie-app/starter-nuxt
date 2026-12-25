<script setup lang="ts">
const route = useRoute();
const { state } = useAuth();

// The middleware guards navigation; this follows the session loading, signing in and signing out.
watch(state, (next) => {
  const target = redirectFor(next, route.path);
  if (target !== null) void navigateTo(target);
});
</script>

<template>
  <NuxtPage />
</template>
