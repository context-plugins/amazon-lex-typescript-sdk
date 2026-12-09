import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the API mode for the test execution is streaming or non-streaming. */
export const ApiModeTestExecutionSummary = {
  Streaming: "Streaming",
  NonStreaming: "NonStreaming",
} as const;
export type ApiModeTestExecutionSummary =
  | (typeof ApiModeTestExecutionSummary)[keyof typeof ApiModeTestExecutionSummary]
  | (string & {});

export const apiModeTestExecutionSummarySchema: EnumSchema<ApiModeTestExecutionSummary> =
  s.enumOf<ApiModeTestExecutionSummary>(ApiModeTestExecutionSummary);
