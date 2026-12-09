import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A category by which the intent analytics were grouped. */
export const NameAnalyticsIntentGroupByKey = {
  IntentName: "IntentName",
  IntentEndState: "IntentEndState",
  IntentLevel: "IntentLevel",
} as const;
export type NameAnalyticsIntentGroupByKey =
  | (typeof NameAnalyticsIntentGroupByKey)[keyof typeof NameAnalyticsIntentGroupByKey]
  | (string & {});

export const nameAnalyticsIntentGroupByKeySchema: EnumSchema<NameAnalyticsIntentGroupByKey> =
  s.enumOf<NameAnalyticsIntentGroupByKey>(NameAnalyticsIntentGroupByKey);
