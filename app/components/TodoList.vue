<script setup lang="ts">
import { z } from "zod";

const todoSchema = z.object({ id: z.string(), title: z.string(), done: z.boolean().nullish() });
type Todo = z.infer<typeof todoSchema>;

const { user, client } = useAuth();
const items = ref<Todo[]>([]);
const title = ref("");
const error = ref<string | null>(null);
let stop: (() => void) | undefined;
const todosOf = () => client().collection("todos", todoSchema);

// Mounted only while signed in, in the browser: the example page. Delete it to start your app.
onMounted(() => {
  const todos = todosOf();
  const load = () =>
    todos.list().then(
      (page) => {
        items.value = page.items;
      },
      (cause: unknown) => {
        error.value = errorMessage(cause);
      },
    );
  void load();
  stop = todos.subscribe(() => void load(), {
    onError: (cause) => {
      error.value = errorMessage(cause);
    },
  });
});
onBeforeUnmount(() => stop?.());

async function add() {
  try {
    if (user.value === null) throw new Error("Sign in to add a todo");
    await todosOf().create({ title: title.value, done: false, owner: user.value.id });
    title.value = "";
  } catch (cause) {
    error.value = errorMessage(cause);
  }
}
</script>

<template>
  <form @submit.prevent="add">
    <input v-model="title" aria-label="New todo" required maxlength="300" />
    <button type="submit">Add</button>
  </form>
  <p v-if="error !== null" role="alert">{{ error }}</p>
  <ul>
    <li v-for="todo in items" :key="todo.id">{{ todo.title }}</li>
  </ul>
</template>
