import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric for which you want to get utterance summary statistics. Count – The number of
 * utterances. Missed – The number of utterances that Amazon Lex failed to recognize. Detected – The
 * number of utterances that Amazon Lex managed to detect. UtteranceTimestamp – The date and time of
 * the utterance.
 */
export const NameAnalyticsUtteranceMetric = {
  Count: "Count",
  Missed: "Missed",
  Detected: "Detected",
  UtteranceTimestamp: "UtteranceTimestamp",
} as const;
export type NameAnalyticsUtteranceMetric =
  | (typeof NameAnalyticsUtteranceMetric)[keyof typeof NameAnalyticsUtteranceMetric]
  | (string & {});

export const nameAnalyticsUtteranceMetricSchema: EnumSchema<NameAnalyticsUtteranceMetric> =
  s.enumOf<NameAnalyticsUtteranceMetric>(NameAnalyticsUtteranceMetric);
