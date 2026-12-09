import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The criterion by which to bin the results. */
export const NameAnalyticsBinKey = {
  ConversationStartTime: "ConversationStartTime",
  UtteranceTimestamp: "UtteranceTimestamp",
} as const;
export type NameAnalyticsBinKey =
  | (typeof NameAnalyticsBinKey)[keyof typeof NameAnalyticsBinKey]
  | (string & {});

export const nameAnalyticsBinKeySchema: EnumSchema<NameAnalyticsBinKey> =
  s.enumOf<NameAnalyticsBinKey>(NameAnalyticsBinKey);
