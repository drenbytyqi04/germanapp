import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Metered, Provider } from "@/lib/ai/types";
import { BudgetReached, metered } from "@/lib/ai/usage";
import { schoolDay } from "@/lib/school-day";

const rpc = vi.fn();
vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/service", () => ({ createServiceClient: () => ({ rpc }) }));

const provider: Provider = { provider: "p", model: "m", maxCostMicros: 500 };
const usage = { inputUnits: 3, outputUnits: 4, audioSeconds: 5, costMicros: 60 };
const call = vi.fn(async (): Promise<Metered<string>> => ({ value: "Hallo", usage }));
const run = (given = provider) => metered("exam_turn", "session", given, call);

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://localhost");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "x");
  vi.stubEnv("SUPABASE_SECRET_KEY", "x");
  vi.stubEnv("HASH_SALT", "only-for-the-tests");
  vi.stubEnv("AI_DAILY_BUDGET_EUR", "2.5");
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  rpc.mockReset();
  call.mockClear();
});

describe("metered", () => {
  it("sets the highest cost aside first and records the real one after", async () => {
    rpc.mockResolvedValueOnce({ data: "id", error: null }).mockResolvedValueOnce({ error: null });
    expect(await run()).toBe("Hallo");
    expect(rpc.mock.calls[0]).toEqual([
      "start_ai_call",
      expect.objectContaining({ p_max_cost_micros: 500, p_daily_budget_micros: 2_500_000 }),
    ]);
    expect(rpc.mock.calls[1]).toEqual(["finish_ai_call", expect.objectContaining({ p_id: "id", p_cost_micros: 60 })]);
  });
  it("never calls the provider without budget or when the check fails", async () => {
    rpc.mockResolvedValueOnce({ data: null, error: null });
    await expect(run()).rejects.toThrow(BudgetReached);
    rpc.mockResolvedValueOnce({ data: null, error: { code: "x" } });
    await expect(run()).rejects.toThrow(BudgetReached);
    expect(call).not.toHaveBeenCalled();
  });
  it("keeps the amount set aside when the provider fails", async () => {
    rpc.mockResolvedValueOnce({ data: "id", error: null });
    call.mockRejectedValueOnce(new Error("down"));
    await expect(run()).rejects.toThrow("down");
    expect(rpc).toHaveBeenCalledTimes(1);
  });
  it("without a database runs only what is free", async () => {
    vi.stubEnv("SUPABASE_SECRET_KEY", "");
    await expect(run()).rejects.toThrow(BudgetReached);
    expect(await run({ ...provider, maxCostMicros: 0 })).toBe("Hallo");
    expect(rpc).not.toHaveBeenCalled();
  });
});

it("changes the day at midnight in Kosovo", () => {
  expect(schoolDay(0, Date.parse("2026-12-28T22:59:00Z"))).toBe("2026-12-28");
  expect(schoolDay(0, Date.parse("2026-12-28T23:01:00Z"))).toBe("2026-12-29");
  expect(schoolDay(0, Date.parse("2026-07-01T22:01:00Z"))).toBe("2026-07-02");
});
