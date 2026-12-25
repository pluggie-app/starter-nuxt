// A NUXT_PUBLIC_PLUGGIE_* variable fills the matching key below at runtime (see .env.example).
export default defineNuxtConfig({
  compatibilityDate: "2026-11-01",
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      pluggieUrl: "",
      pluggieEnvironment: "",
      pluggiePublishableKey: "",
    },
  },
});
