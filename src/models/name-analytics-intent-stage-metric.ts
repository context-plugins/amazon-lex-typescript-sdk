import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric for which you want to get intent stage summary statistics. See Key definitions for
 * more details about these metrics. Count – The number of times the intent stage occurred. Success
 * – The number of times the intent stage succeeded. Failure – The number of times the intent stage
 * failed. Dropped – The number of times the user dropped the intent stage. Retry – The number of
 * times the bot tried to elicit a response from the user at this stage.
 */
export const NameAnalyticsIntentStageMetric = {
  Count: "Count",
  Success: "Success",
  Failed: "Failed",
  Dropped: "Dropped",
  Retry: "Retry",
} as const;
export type NameAnalyticsIntentStageMetric =
  | (typeof NameAnalyticsIntentStageMetric)[keyof typeof NameAnalyticsIntentStageMetric]
  | (string & {});

export const nameAnalyticsIntentStageMetricSchema: EnumSchema<NameAnalyticsIntentStageMetric> =
  s.enumOf<NameAnalyticsIntentStageMetric>(NameAnalyticsIntentStageMetric);
