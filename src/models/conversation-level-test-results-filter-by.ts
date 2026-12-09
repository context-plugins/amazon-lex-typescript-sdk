import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endToEndResultConversationLevelTestResultsFilterBySchema,
  type EndToEndResultConversationLevelTestResultsFilterBy,
} from "./end-to-end-result-conversation-level-test-results-filter-by.js";

export type ConversationLevelTestResultsFilterBy = {
  /**
   * The selection of matched or mismatched end-to-end status to filter test set results data at the
   * conversation level.
   */
  endToEndResult?: EndToEndResultConversationLevelTestResultsFilterBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationLevelTestResultsFilterBySchema: Schema<ConversationLevelTestResultsFilterBy> =
  s.object<ConversationLevelTestResultsFilterBy>(
    {
      endToEndResult: s.optional(s.lazy(() => endToEndResultConversationLevelTestResultsFilterBySchema)),
    },
    { additionalProperties: s.json() },
  );
