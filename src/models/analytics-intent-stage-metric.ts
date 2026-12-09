import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsIntentStageMetricSchema,
  type NameAnalyticsIntentStageMetric,
} from "./name-analytics-intent-stage-metric.js";
import {
  orderAnalyticsIntentStageMetricSchema,
  type OrderAnalyticsIntentStageMetric,
} from "./order-analytics-intent-stage-metric.js";
import {
  statisticAnalyticsIntentStageMetricSchema,
  type StatisticAnalyticsIntentStageMetric,
} from "./statistic-analytics-intent-stage-metric.js";

export type AnalyticsIntentStageMetric = {
  /**
   * The metric for which you want to get intent stage summary statistics. See Key definitions for
   * more details about these metrics. Count – The number of times the intent stage occurred.
   * Success – The number of times the intent stage succeeded. Failure – The number of times the
   * intent stage failed. Dropped – The number of times the user dropped the intent stage. Retry –
   * The number of times the bot tried to elicit a response from the user at this stage.
   */
  name: NameAnalyticsIntentStageMetric;
  /**
   * The summary statistic to calculate. Sum – The total count for the category you provide in name.
   * Average – The total count divided by the number of intent stages in the category you provide in
   * name. Max – The highest count in the category you provide in name.
   */
  statistic: StatisticAnalyticsIntentStageMetric;
  /**
   * Specifies whether to sort the results in ascending or descending order of the summary statistic
   * (value in the response).
   */
  order?: OrderAnalyticsIntentStageMetric;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsIntentStageMetricSchema: Schema<AnalyticsIntentStageMetric> =
  s.object<AnalyticsIntentStageMetric>(
    {
      name: nameAnalyticsIntentStageMetricSchema,
      statistic: statisticAnalyticsIntentStageMetricSchema,
      order: s.optional(s.lazy(() => orderAnalyticsIntentStageMetricSchema)),
    },
    { additionalProperties: s.json() },
  );
