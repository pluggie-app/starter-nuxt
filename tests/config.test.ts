import { describe, expect, it } from "vitest";
import { readConfig } from "../app/utils/config";
import { errorMessage } from "../app/utils/error-message";

const valid = {
  pluggieUrl: "http://localhost:3300",
  pluggieEnvironment: "env_1",
  pluggiePublishableKey: "plg_pk_abc",
};

describe("readConfig", () => {
  it("reads the three public keys", () => {
    expect(readConfig(valid)).toEqual({
      url: "http://localhost:3300",
      environment: "env_1",
      publishableKey: "plg_pk_abc",
    });
  });

  it("names every variable that is missing", () => {
    expect(() => readConfig({})).toThrow(
      "Set NUXT_PUBLIC_PLUGGIE_URL, NUXT_PUBLIC_PLUGGIE_ENVIRONMENT, NUXT_PUBLIC_PLUGGIE_PUBLISHABLE_KEY",
    );
  });

  it("refuses a key that is not publishable", () => {
    expect(() => readConfig({ ...valid, pluggiePublishableKey: "plg_secret" })).toThrow(
      "NUXT_PUBLIC_PLUGGIE_PUBLISHABLE_KEY",
    );
  });
});

describe("errorMessage", () => {
  it("shows an error's message, and a plain note for anything else", () => {
    expect(errorMessage(new Error("boom"))).toBe("boom");
    expect(errorMessage("x")).toBe("Something went wrong");
  });
});
