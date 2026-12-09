import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category by which the utterance analytics were grouped. */
export const NameAnalyticsUtteranceGroupByKey = {
  UtteranceText: "UtteranceText",
  UtteranceState: "UtteranceState",
} as const;
export type NameAnalyticsUtteranceGroupByKey =
  | (typeof NameAnalyticsUtteranceGroupByKey)[keyof typeof NameAnalyticsUtteranceGroupByKey]
  | (string & {});

export const nameAnalyticsUtteranceGroupByKeySchema: EnumSchema<NameAnalyticsUtteranceGroupByKey> =
  s.enumOf<NameAnalyticsUtteranceGroupByKey>(NameAnalyticsUtteranceGroupByKey);
