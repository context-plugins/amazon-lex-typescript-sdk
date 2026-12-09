import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the alias. When the alias is Available, the alias is ready for use with
 * your bot.
 */
export const BotAliasStatusDescribeBotAliasResponse = {
  Creating: "Creating",
  Available: "Available",
  Deleting: "Deleting",
  Failed: "Failed",
} as const;
export type BotAliasStatusDescribeBotAliasResponse =
  | (typeof BotAliasStatusDescribeBotAliasResponse)[keyof typeof BotAliasStatusDescribeBotAliasResponse]
  | (string & {});

export const botAliasStatusDescribeBotAliasResponseSchema: EnumSchema<BotAliasStatusDescribeBotAliasResponse> =
  s.enumOf<BotAliasStatusDescribeBotAliasResponse>(BotAliasStatusDescribeBotAliasResponse);
