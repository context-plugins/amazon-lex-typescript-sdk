import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the bot alias. When the status is Available the alias is ready for use. */
export const BotAliasStatusUpdateBotAliasResponse = {
  Creating: "Creating",
  Available: "Available",
  Deleting: "Deleting",
  Failed: "Failed",
} as const;
export type BotAliasStatusUpdateBotAliasResponse =
  | (typeof BotAliasStatusUpdateBotAliasResponse)[keyof typeof BotAliasStatusUpdateBotAliasResponse]
  | (string & {});

export const botAliasStatusUpdateBotAliasResponseSchema: EnumSchema<BotAliasStatusUpdateBotAliasResponse> =
  s.enumOf<BotAliasStatusUpdateBotAliasResponse>(BotAliasStatusUpdateBotAliasResponse);
