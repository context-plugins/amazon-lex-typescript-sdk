import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The end-to-end success or failure of the test result evaluation item. */
export const EndToEndResultConversationLevelTestResultItem = {
  Matched: "Matched",
  Mismatched: "Mismatched",
  ExecutionError: "ExecutionError",
} as const;
export type EndToEndResultConversationLevelTestResultItem =
  | (typeof EndToEndResultConversationLevelTestResultItem)[keyof typeof EndToEndResultConversationLevelTestResultItem]
  | (string & {});

export const endToEndResultConversationLevelTestResultItemSchema: EnumSchema<EndToEndResultConversationLevelTestResultItem> =
  s.enumOf<EndToEndResultConversationLevelTestResultItem>(EndToEndResultConversationLevelTestResultItem);
