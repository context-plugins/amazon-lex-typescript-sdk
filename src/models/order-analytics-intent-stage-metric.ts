import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to sort the results in ascending or descending order of the summary statistic
 * (value in the response).
 */
export const OrderAnalyticsIntentStageMetric = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderAnalyticsIntentStageMetric =
  | (typeof OrderAnalyticsIntentStageMetric)[keyof typeof OrderAnalyticsIntentStageMetric]
  | (string & {});

export const orderAnalyticsIntentStageMetricSchema: EnumSchema<OrderAnalyticsIntentStageMetric> =
  s.enumOf<OrderAnalyticsIntentStageMetric>(OrderAnalyticsIntentStageMetric);
