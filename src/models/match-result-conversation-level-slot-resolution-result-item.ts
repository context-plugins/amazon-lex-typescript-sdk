import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of matching slots used in the slots listings for the slot resolution evaluation. */
export const MatchResultConversationLevelSlotResolutionResultItem = {
  Matched: "Matched",
  Mismatched: "Mismatched",
  ExecutionError: "ExecutionError",
} as const;
export type MatchResultConversationLevelSlotResolutionResultItem =
  | (typeof MatchResultConversationLevelSlotResolutionResultItem)[keyof typeof MatchResultConversationLevelSlotResolutionResultItem]
  | (string & {});

export const matchResultConversationLevelSlotResolutionResultItemSchema: EnumSchema<MatchResultConversationLevelSlotResolutionResultItem> =
  s.enumOf<MatchResultConversationLevelSlotResolutionResultItem>(
    MatchResultConversationLevelSlotResolutionResultItem,
  );
