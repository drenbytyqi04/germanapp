import { describe, expect, it } from "vitest";
import { securityHeaders } from "@/lib/security-headers";

const robots = (env?: string) => securityHeaders(env).find((h) => h.key === "X-Robots-Tag")?.value;

describe("securityHeaders", () => {
  it("allows indexing only in production", () => {
    expect(robots("production")).toBeUndefined();
    expect(robots("preview")).toBe("noindex, nofollow");
    expect(robots(undefined)).toBe("noindex, nofollow");
  });
});
