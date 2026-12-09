import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether we use streaming or non-streaming APIs for the test set execution. For
 * streaming, StartConversation Runtime API is used. Whereas, for non-streaming, RecognizeUtterance
 * and RecognizeText Amazon Lex Runtime API are used.
 */
export const ApiModeStartTestExecutionRequest = {
  Streaming: "Streaming",
  NonStreaming: "NonStreaming",
} as const;
export type ApiModeStartTestExecutionRequest =
  | (typeof ApiModeStartTestExecutionRequest)[keyof typeof ApiModeStartTestExecutionRequest]
  | (string & {});

export const apiModeStartTestExecutionRequestSchema: EnumSchema<ApiModeStartTestExecutionRequest> =
  s.enumOf<ApiModeStartTestExecutionRequest>(ApiModeStartTestExecutionRequest);
