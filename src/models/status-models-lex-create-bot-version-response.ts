import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you send a request to create or update a bot, Amazon Lex sets the status response element to
 * BUILDING. After Amazon Lex builds the bot, it sets status to READY. If Amazon Lex can't build the
 * bot, it sets status to FAILED. Amazon Lex returns the reason for the failure in the failureReason
 * response element.
 */
export const StatusModelsLexCreateBotVersionResponse = {
  Building: "BUILDING",
  Ready: "READY",
  ReadyBasicTesting: "READY_BASIC_TESTING",
  Failed: "FAILED",
  NotBuilt: "NOT_BUILT",
} as const;
export type StatusModelsLexCreateBotVersionResponse =
  | (typeof StatusModelsLexCreateBotVersionResponse)[keyof typeof StatusModelsLexCreateBotVersionResponse]
  | (string & {});

export const statusModelsLexCreateBotVersionResponseSchema: EnumSchema<StatusModelsLexCreateBotVersionResponse> =
  s.enumOf<StatusModelsLexCreateBotVersionResponse>(StatusModelsLexCreateBotVersionResponse);
