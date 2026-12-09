import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether we use streaming or non-streaming APIs for the test set execution. For
 * streaming, StartConversation Amazon Lex Runtime API is used. Whereas for non-streaming,
 * RecognizeUtterance and RecognizeText Amazon Lex Runtime API are used.
 */
export const ApiModeStartTestExecutionResponse = {
  Streaming: "Streaming",
  NonStreaming: "NonStreaming",
} as const;
export type ApiModeStartTestExecutionResponse =
  | (typeof ApiModeStartTestExecutionResponse)[keyof typeof ApiModeStartTestExecutionResponse]
  | (string & {});

export const apiModeStartTestExecutionResponseSchema: EnumSchema<ApiModeStartTestExecutionResponse> =
  s.enumOf<ApiModeStartTestExecutionResponse>(ApiModeStartTestExecutionResponse);
