import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of deleting the bot locale. The locale first enters the Deleting status. Once the
 * locale is deleted it no longer appears in the list of locales for the bot.
 */
export const BotLocaleStatusDeleteBotLocaleResponse = {
  Creating: "Creating",
  Building: "Building",
  Built: "Built",
  ReadyExpressTesting: "ReadyExpressTesting",
  Failed: "Failed",
  Deleting: "Deleting",
  NotBuilt: "NotBuilt",
  Importing: "Importing",
  Processing: "Processing",
} as const;
export type BotLocaleStatusDeleteBotLocaleResponse =
  | (typeof BotLocaleStatusDeleteBotLocaleResponse)[keyof typeof BotLocaleStatusDeleteBotLocaleResponse]
  | (string & {});

export const botLocaleStatusDeleteBotLocaleResponseSchema: EnumSchema<BotLocaleStatusDeleteBotLocaleResponse> =
  s.enumOf<BotLocaleStatusDeleteBotLocaleResponse>(BotLocaleStatusDeleteBotLocaleResponse);
