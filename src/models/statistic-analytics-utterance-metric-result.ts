import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The summary statistic that you requested to calculate. Sum – The total count for the category you
 * provide in name. Average – The total count divided by the number of utterances in the category
 * you provide in name. Max – The highest count in the category you provide in name.
 */
export const StatisticAnalyticsUtteranceMetricResult = {
  Sum: "Sum",
  Avg: "Avg",
  Max: "Max",
} as const;
export type StatisticAnalyticsUtteranceMetricResult =
  | (typeof StatisticAnalyticsUtteranceMetricResult)[keyof typeof StatisticAnalyticsUtteranceMetricResult]
  | (string & {});

export const statisticAnalyticsUtteranceMetricResultSchema: EnumSchema<StatisticAnalyticsUtteranceMetricResult> =
  s.enumOf<StatisticAnalyticsUtteranceMetricResult>(StatisticAnalyticsUtteranceMetricResult);
