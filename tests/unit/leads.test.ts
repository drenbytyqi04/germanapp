import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LEAD_GOALS, LEAD_LEVELS, LEAD_STATUSES, LEAD_TIMES, leadSchema, toE164 } from "@/lib/leads";
import { GOALS } from "@/lib/test/session";
import { sq } from "@/messages/sq";

const valid = { name: " Arta ", phone: "+383 44 000 000", goal: "exam", level: "B1", time: "any", consent: "yes" };

describe("registration", () => {
  it("cleans up the name and the number", () => {
    expect(leadSchema.parse(valid)).toMatchObject({ name: "Arta", phone: "+38344000000" });
    expect(toE164("00355 (69) 000-0000")).toBe("+355690000000");
  });

  it.each([
    ["no country code", { phone: "044 000 000" }],
    ["letters in the number", { phone: "+38344abc000" }],
    ["no name", { name: " " }],
    ["an unknown level", { level: "C2" }],
    ["no consent", { consent: undefined }],
  ])("refuses %s", (_what, change) => {
    expect(leadSchema.safeParse({ ...valid, ...change }).success).toBe(false);
  });

  it("accepts every goal of the level test and has a label for every value", () => {
    expect([...LEAD_GOALS]).toEqual([...GOALS]);
    expect(Object.keys(sq.registration.levels)).toEqual([...LEAD_LEVELS]);
    expect(Object.keys(sq.registration.times)).toEqual([...LEAD_TIMES]);
    expect(Object.keys(sq.admin.leads.statuses)).toEqual([...LEAD_STATUSES]);
  });

  it("allows the same values in the database", () => {
    const sql = readdirSync("supabase/migrations").map((file) => readFileSync(`supabase/migrations/${file}`, "utf8")).join();
    const list = (column: string, values: readonly string[]) =>
      `check (${column} in (${values.map((value) => `'${value}'`).join(", ")}))`;
    expect(sql).toContain(list("goal", LEAD_GOALS));
    expect(sql).toContain(list("level", LEAD_LEVELS));
    expect(sql).toContain(list("preferred_time", LEAD_TIMES));
    expect(sql).toContain(list("status", LEAD_STATUSES));
  });
});
