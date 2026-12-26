import { describe, expect, it } from "vitest";
import { z } from "zod";
import { parseEnv } from "@/lib/env/parse";

const schema = z.object({ URL: z.url(), KEY: z.string().min(1) });

describe("parseEnv", () => {
  it("returns valid values", () => {
    const values = { URL: "https://example.com", KEY: "abc" };
    expect(parseEnv(schema, values)).toEqual(values);
  });

  it("names every broken variable without printing its value", () => {
    const parse = () => parseEnv(schema, { URL: "secret-value" });
    expect(parse).toThrow("Missing or invalid environment variables: URL, KEY");
    expect(parse).not.toThrow("secret-value");
  });
});
