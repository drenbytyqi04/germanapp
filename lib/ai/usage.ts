import "server-only";
import { aiDailyBudgetMicros } from "@/lib/env/server";
import { databaseIsConnected } from "@/lib/supabase/connected";
import { createServiceClient } from "@/lib/supabase/service";
import type { Metered, Provider } from "./types";

export const AI_FEATURES = ["exam_transcription", "exam_turn", "exam_evaluation", "exam_speech"] as const;
export type AiFeature = (typeof AI_FEATURES)[number];

/** The day's budget is used up, or nobody can count what the call would cost. */
export class BudgetReached extends Error {
  override name = "BudgetReached";
}

/** The only way to call a provider: checks the budget first and records the cost afterwards. */
export async function metered<T>(
  feature: AiFeature,
  sessionId: string,
  provider: Provider,
  call: () => Promise<Metered<T>>,
): Promise<T> {
  if (!databaseIsConnected()) {
    if (provider.maxCostMicros > 0) throw new BudgetReached();
    return (await call()).value;
  }

  const database = createServiceClient();
  const { data: id, error } = await database.rpc("start_ai_call", {
    p_feature: feature,
    p_session_ref: sessionId,
    p_provider: provider.provider,
    p_model: provider.model,
    p_max_cost_micros: provider.maxCostMicros,
    p_daily_budget_micros: aiDailyBudgetMicros(),
  });
  if (error) console.error("AI budget check failed", error.code);
  if (error || !id) throw new BudgetReached();

  // When the call fails the amount set aside stays counted, because it may still be billed.
  const { value, usage } = await call();
  const { error: notRecorded } = await database.rpc("finish_ai_call", {
    p_id: id,
    p_input_units: usage.inputUnits,
    p_output_units: usage.outputUnits,
    p_audio_seconds: usage.audioSeconds,
    p_cost_micros: usage.costMicros,
  });
  if (notRecorded) console.error("AI usage was not recorded", notRecorded.code);
  return value;
}
