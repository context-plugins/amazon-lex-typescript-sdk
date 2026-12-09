import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The bot's build status. When the status is ReadyExpressTesting you can test the bot using the
 * utterances defined for the intents and slot types. When the status is Built, the bot is ready for
 * use and can be tested using any utterance.
 */
export const BotLocaleStatusBuildBotLocaleResponse = {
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
export type BotLocaleStatusBuildBotLocaleResponse =
  | (typeof BotLocaleStatusBuildBotLocaleResponse)[keyof typeof BotLocaleStatusBuildBotLocaleResponse]
  | (string & {});

export const botLocaleStatusBuildBotLocaleResponseSchema: EnumSchema<BotLocaleStatusBuildBotLocaleResponse> =
  s.enumOf<BotLocaleStatusBuildBotLocaleResponse>(BotLocaleStatusBuildBotLocaleResponse);
