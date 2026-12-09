import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The statistic that you requested to calculate. Sum – The total count for the category you provide
 * in name. Average – The total count divided by the number of intents in the category you provide
 * in name. Max – The highest count in the category you provide in name.
 */
export const StatisticAnalyticsIntentMetricResult = {
  Sum: "Sum",
  Avg: "Avg",
  Max: "Max",
} as const;
export type StatisticAnalyticsIntentMetricResult =
  | (typeof StatisticAnalyticsIntentMetricResult)[keyof typeof StatisticAnalyticsIntentMetricResult]
  | (string & {});

export const statisticAnalyticsIntentMetricResultSchema: EnumSchema<StatisticAnalyticsIntentMetricResult> =
  s.enumOf<StatisticAnalyticsIntentMetricResult>(StatisticAnalyticsIntentMetricResult);
