import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the bot. If the status is Failed, the reasons for the failure are listed in the
 * failureReasons field.
 */
export const BotLocaleStatusDescribeBotLocaleResponse = {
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
export type BotLocaleStatusDescribeBotLocaleResponse =
  | (typeof BotLocaleStatusDescribeBotLocaleResponse)[keyof typeof BotLocaleStatusDescribeBotLocaleResponse]
  | (string & {});

export const botLocaleStatusDescribeBotLocaleResponseSchema: EnumSchema<BotLocaleStatusDescribeBotLocaleResponse> =
  s.enumOf<BotLocaleStatusDescribeBotLocaleResponse>(BotLocaleStatusDescribeBotLocaleResponse);
