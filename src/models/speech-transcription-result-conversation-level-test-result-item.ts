import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The speech transcription success or failure of the test result evaluation item. */
export const SpeechTranscriptionResultConversationLevelTestResultItem = {
  Matched: "Matched",
  Mismatched: "Mismatched",
  ExecutionError: "ExecutionError",
} as const;
export type SpeechTranscriptionResultConversationLevelTestResultItem =
  | (typeof SpeechTranscriptionResultConversationLevelTestResultItem)[keyof typeof SpeechTranscriptionResultConversationLevelTestResultItem]
  | (string & {});

export const speechTranscriptionResultConversationLevelTestResultItemSchema: EnumSchema<SpeechTranscriptionResultConversationLevelTestResultItem> =
  s.enumOf<SpeechTranscriptionResultConversationLevelTestResultItem>(
    SpeechTranscriptionResultConversationLevelTestResultItem,
  );
