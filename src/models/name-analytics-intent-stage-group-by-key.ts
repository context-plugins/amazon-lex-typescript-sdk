import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A category by which the intent stage analytics were grouped. */
export const NameAnalyticsIntentStageGroupByKey = {
  IntentStageName: "IntentStageName",
  SwitchedToIntent: "SwitchedToIntent",
} as const;
export type NameAnalyticsIntentStageGroupByKey =
  | (typeof NameAnalyticsIntentStageGroupByKey)[keyof typeof NameAnalyticsIntentStageGroupByKey]
  | (string & {});

export const nameAnalyticsIntentStageGroupByKeySchema: EnumSchema<NameAnalyticsIntentStageGroupByKey> =
  s.enumOf<NameAnalyticsIntentStageGroupByKey>(NameAnalyticsIntentStageGroupByKey);
