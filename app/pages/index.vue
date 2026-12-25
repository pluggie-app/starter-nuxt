<script setup lang="ts">
const { state, user, client } = useAuth();
const error = ref<string | null>(null);

async function signOut() {
  try {
    await client().auth.signOut();
  } catch (cause) {
    error.value = errorMessage(cause);
  }
}
</script>

<template>
  <p v-if="state.status !== 'signed-in'">Loading…</p>
  <main v-else>
    <h1>Todos</h1>
    <p>
      {{ user?.email }}
      <button type="button" @click="signOut">Sign out</button>
    </p>
    <p v-if="error !== null" role="alert">{{ error }}</p>
    <TodoList />
  </main>
</template>
