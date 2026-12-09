import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category by which the session analytics were grouped. */
export const NameAnalyticsSessionGroupByKey = {
  ConversationEndState: "ConversationEndState",
  LocaleId: "LocaleId",
} as const;
export type NameAnalyticsSessionGroupByKey =
  | (typeof NameAnalyticsSessionGroupByKey)[keyof typeof NameAnalyticsSessionGroupByKey]
  | (string & {});

export const nameAnalyticsSessionGroupByKeySchema: EnumSchema<NameAnalyticsSessionGroupByKey> =
  s.enumOf<NameAnalyticsSessionGroupByKey>(NameAnalyticsSessionGroupByKey);
