<script setup lang="ts">
import type { Step } from "../utils/auth-guard";

const { state, client } = useAuth();
const mode = ref<"sign-in" | "sign-up">("sign-in");
const step = ref<Step>({ step: "done" });
const email = ref("");
const password = ref("");
const code = ref("");
const error = ref<string | null>(null);
const busy = ref(false);

const needsCode = computed(() => step.value.step !== "done");
const label = computed(() =>
  needsCode.value ? "Continue" : mode.value === "sign-in" ? "Sign in" : "Sign up",
);

async function submit() {
  busy.value = true;
  error.value = null;
  try {
    const { auth } = client();
    const current = step.value;
    if (current.step === "mfa")
      await auth.completeMfa({ mfaToken: current.mfaToken, code: code.value });
    else if (current.step === "confirm")
      step.value = stepOf(
        await auth.confirmSignUp({ verificationId: current.verificationId, code: code.value }),
      );
    else {
      const input = { email: email.value, password: password.value };
      step.value = stepOf(
        await (mode.value === "sign-in" ? auth.signIn(input) : auth.signUp(input)),
      );
    }
    code.value = "";
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <p v-if="state.status !== 'signed-out'">Loading…</p>
  <form v-else @submit.prevent="submit">
    <h1>{{ mode === "sign-in" ? "Sign in" : "Sign up" }}</h1>
    <label v-if="needsCode">
      {{ step.step === "mfa" ? "Authenticator code" : "Code from your email" }}
      <input v-model="code" autocomplete="one-time-code" inputmode="numeric" required />
    </label>
    <template v-else>
      <label>
        Email
        <input v-model="email" type="email" autocomplete="email" required />
      </label>
      <label>
        Password
        <input
          v-model="password"
          type="password"
          :autocomplete="mode === 'sign-in' ? 'current-password' : 'new-password'"
          required
        />
      </label>
    </template>
    <p v-if="error !== null" role="alert">{{ error }}</p>
    <button type="submit" :disabled="busy">{{ label }}</button>
    <button
      v-if="!needsCode"
      type="button"
      @click="mode = mode === 'sign-in' ? 'sign-up' : 'sign-in'"
    >
      {{ mode === "sign-in" ? "Create an account" : "I have an account" }}
    </button>
  </form>
</template>
