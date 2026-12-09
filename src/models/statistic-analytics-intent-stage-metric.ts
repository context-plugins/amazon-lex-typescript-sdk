import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The summary statistic to calculate. Sum – The total count for the category you provide in name.
 * Average – The total count divided by the number of intent stages in the category you provide in
 * name. Max – The highest count in the category you provide in name.
 */
export const StatisticAnalyticsIntentStageMetric = {
  Sum: "Sum",
  Avg: "Avg",
  Max: "Max",
} as const;
export type StatisticAnalyticsIntentStageMetric =
  | (typeof StatisticAnalyticsIntentStageMetric)[keyof typeof StatisticAnalyticsIntentStageMetric]
  | (string & {});

export const statisticAnalyticsIntentStageMetricSchema: EnumSchema<StatisticAnalyticsIntentStageMetric> =
  s.enumOf<StatisticAnalyticsIntentStageMetric>(StatisticAnalyticsIntentStageMetric);
