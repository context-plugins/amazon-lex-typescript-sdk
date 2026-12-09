import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsSessionMetricSchema,
  type NameAnalyticsSessionMetric,
} from "./name-analytics-session-metric.js";
import { orderVariantRrydvlSchema, type OrderVariantRrydvl } from "./order-variant-rrydvl.js";
import {
  statisticAnalyticsSessionMetricSchema,
  type StatisticAnalyticsSessionMetric,
} from "./statistic-analytics-session-metric.js";

export type AnalyticsSessionMetric = {
  /**
   * The metric for which you want to get session summary statistics. Count – The number of
   * sessions. Success – The number of sessions that succeeded. Failure – The number of sessions
   * that failed. Dropped – The number of sessions that the user dropped. Duration – The duration of
   * sessions. TurnsPerSession – The number of turns in the sessions. Concurrency – The number of
   * sessions occurring in the same period of time.
   */
  name: NameAnalyticsSessionMetric;
  /**
   * The summary statistic to calculate. Sum – The total count for the category you provide in name.
   * Average – The total count divided by the number of sessions in the category you provide in
   * name. Max – The highest count in the category you provide in name.
   */
  statistic: StatisticAnalyticsSessionMetric;
  /** Specifies whether to sort the results in ascending or descending order. */
  order?: OrderVariantRrydvl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsSessionMetricSchema: Schema<AnalyticsSessionMetric> = s.object<AnalyticsSessionMetric>(
  {
    name: nameAnalyticsSessionMetricSchema,
    statistic: statisticAnalyticsSessionMetricSchema,
    order: s.optional(s.lazy(() => orderVariantRrydvlSchema)),
  },
  { additionalProperties: s.json() },
);
