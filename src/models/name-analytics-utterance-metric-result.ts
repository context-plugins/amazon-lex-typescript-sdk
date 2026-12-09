import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric that you requested. Count – The number of utterances. Missed – The number of
 * utterances that Amazon Lex failed to recognize. Detected – The number of utterances that Amazon
 * Lex managed to detect. UtteranceTimestamp – The date and time of the utterance.
 */
export const NameAnalyticsUtteranceMetricResult = {
  Count: "Count",
  Missed: "Missed",
  Detected: "Detected",
  UtteranceTimestamp: "UtteranceTimestamp",
} as const;
export type NameAnalyticsUtteranceMetricResult =
  | (typeof NameAnalyticsUtteranceMetricResult)[keyof typeof NameAnalyticsUtteranceMetricResult]
  | (string & {});

export const nameAnalyticsUtteranceMetricResultSchema: EnumSchema<NameAnalyticsUtteranceMetricResult> =
  s.enumOf<NameAnalyticsUtteranceMetricResult>(NameAnalyticsUtteranceMetricResult);
