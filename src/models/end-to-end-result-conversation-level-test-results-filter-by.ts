import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The selection of matched or mismatched end-to-end status to filter test set results data at the
 * conversation level.
 */
export const EndToEndResultConversationLevelTestResultsFilterBy = {
  Matched: "Matched",
  Mismatched: "Mismatched",
  ExecutionError: "ExecutionError",
} as const;
export type EndToEndResultConversationLevelTestResultsFilterBy =
  | (typeof EndToEndResultConversationLevelTestResultsFilterBy)[keyof typeof EndToEndResultConversationLevelTestResultsFilterBy]
  | (string & {});

export const endToEndResultConversationLevelTestResultsFilterBySchema: EnumSchema<EndToEndResultConversationLevelTestResultsFilterBy> =
  s.enumOf<EndToEndResultConversationLevelTestResultsFilterBy>(
    EndToEndResultConversationLevelTestResultsFilterBy,
  );
