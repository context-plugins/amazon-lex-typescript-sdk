import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the expected and actual speech transcriptions match or not, or if there is an
 * error in execution.
 */
export const SpeechTranscriptionResultUserTurnResult = {
  Matched: "Matched",
  Mismatched: "Mismatched",
  ExecutionError: "ExecutionError",
} as const;
export type SpeechTranscriptionResultUserTurnResult =
  | (typeof SpeechTranscriptionResultUserTurnResult)[keyof typeof SpeechTranscriptionResultUserTurnResult]
  | (string & {});

export const speechTranscriptionResultUserTurnResultSchema: EnumSchema<SpeechTranscriptionResultUserTurnResult> =
  s.enumOf<SpeechTranscriptionResultUserTurnResult>(SpeechTranscriptionResultUserTurnResult);
