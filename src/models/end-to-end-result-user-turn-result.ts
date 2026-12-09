import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the expected and actual outputs match or not, or if there is an error in
 * execution.
 */
export const EndToEndResultUserTurnResult = {
  Matched: "Matched",
  Mismatched: "Mismatched",
  ExecutionError: "ExecutionError",
} as const;
export type EndToEndResultUserTurnResult =
  | (typeof EndToEndResultUserTurnResult)[keyof typeof EndToEndResultUserTurnResult]
  | (string & {});

export const endToEndResultUserTurnResultSchema: EnumSchema<EndToEndResultUserTurnResult> =
  s.enumOf<EndToEndResultUserTurnResult>(EndToEndResultUserTurnResult);
