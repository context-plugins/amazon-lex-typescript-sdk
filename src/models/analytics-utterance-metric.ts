import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsUtteranceMetricSchema,
  type NameAnalyticsUtteranceMetric,
} from "./name-analytics-utterance-metric.js";
import { orderVariantRrydvlSchema, type OrderVariantRrydvl } from "./order-variant-rrydvl.js";
import {
  statisticAnalyticsUtteranceMetricSchema,
  type StatisticAnalyticsUtteranceMetric,
} from "./statistic-analytics-utterance-metric.js";

export type AnalyticsUtteranceMetric = {
  /**
   * The metric for which you want to get utterance summary statistics. Count – The number of
   * utterances. Missed – The number of utterances that Amazon Lex failed to recognize. Detected –
   * The number of utterances that Amazon Lex managed to detect. UtteranceTimestamp – The date and
   * time of the utterance.
   */
  name: NameAnalyticsUtteranceMetric;
  /**
   * The summary statistic to calculate. Sum – The total count for the category you provide in name.
   * Average – The total count divided by the number of utterances in the category you provide in
   * name. Max – The highest count in the category you provide in name.
   */
  statistic: StatisticAnalyticsUtteranceMetric;
  /** Specifies whether to sort the results in ascending or descending order. */
  order?: OrderVariantRrydvl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsUtteranceMetricSchema: Schema<AnalyticsUtteranceMetric> =
  s.object<AnalyticsUtteranceMetric>(
    {
      name: nameAnalyticsUtteranceMetricSchema,
      statistic: statisticAnalyticsUtteranceMetricSchema,
      order: s.optional(s.lazy(() => orderVariantRrydvlSchema)),
    },
    { additionalProperties: s.json() },
  );
