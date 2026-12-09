import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The summary statistic that you requested to calculate. Sum – The total count for the category you
 * provide in name. Average – The total count divided by the number of intent stages in the category
 * you provide in name. Max – The highest count in the category you provide in name.
 */
export const StatisticAnalyticsIntentStageMetricResult = {
  Sum: "Sum",
  Avg: "Avg",
  Max: "Max",
} as const;
export type StatisticAnalyticsIntentStageMetricResult =
  | (typeof StatisticAnalyticsIntentStageMetricResult)[keyof typeof StatisticAnalyticsIntentStageMetricResult]
  | (string & {});

export const statisticAnalyticsIntentStageMetricResultSchema: EnumSchema<StatisticAnalyticsIntentStageMetricResult> =
  s.enumOf<StatisticAnalyticsIntentStageMetricResult>(StatisticAnalyticsIntentStageMetricResult);
