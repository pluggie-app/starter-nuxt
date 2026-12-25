import { z } from "zod";

const configSchema = z.object({
  url: z.url(),
  environment: z.string().min(1),
  publishableKey: z.string().startsWith("plg_pk_"),
});
export type PluggieConfig = z.infer<typeof configSchema>;

/** The variable each config field is read from, for error messages. */
const VARIABLES = {
  url: "NUXT_PUBLIC_PLUGGIE_URL",
  environment: "NUXT_PUBLIC_PLUGGIE_ENVIRONMENT",
  publishableKey: "NUXT_PUBLIC_PLUGGIE_PUBLISHABLE_KEY",
} as const;

/** The `runtimeConfig.public` keys this kit reads. */
export interface PublicConfig {
  pluggieUrl?: string | undefined;
  pluggieEnvironment?: string | undefined;
  pluggiePublishableKey?: string | undefined;
}

/** Parses the public runtime config; throws naming every variable that is missing or malformed. */
export function readConfig(config: PublicConfig): PluggieConfig {
  const result = configSchema.safeParse({
    url: config.pluggieUrl,
    environment: config.pluggieEnvironment,
    publishableKey: config.pluggiePublishableKey,
  });
  if (result.success) return result.data;
  const names = new Set(
    result.error.issues.flatMap((issue) => {
      const field = issue.path[0];
      return field === "url" || field === "environment" || field === "publishableKey"
        ? [VARIABLES[field]]
        : [];
    }),
  );
  throw new Error(`Set ${[...names].join(", ")} in .env (see .env.example).`);
}
