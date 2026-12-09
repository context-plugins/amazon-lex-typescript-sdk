import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the locale. When the bot status is Built the locale is ready for use. */
export const BotLocaleStatusUpdateBotLocaleResponse = {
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
export type BotLocaleStatusUpdateBotLocaleResponse =
  | (typeof BotLocaleStatusUpdateBotLocaleResponse)[keyof typeof BotLocaleStatusUpdateBotLocaleResponse]
  | (string & {});

export const botLocaleStatusUpdateBotLocaleResponseSchema: EnumSchema<BotLocaleStatusUpdateBotLocaleResponse> =
  s.enumOf<BotLocaleStatusUpdateBotLocaleResponse>(BotLocaleStatusUpdateBotLocaleResponse);
