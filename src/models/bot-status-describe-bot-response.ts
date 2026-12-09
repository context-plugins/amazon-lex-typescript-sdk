import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the bot. When the status is Available the bot is ready to be used in
 * conversations with users.
 */
export const BotStatusDescribeBotResponse = {
  Creating: "Creating",
  Available: "Available",
  Inactive: "Inactive",
  Deleting: "Deleting",
  Failed: "Failed",
  Versioning: "Versioning",
  Importing: "Importing",
  Updating: "Updating",
} as const;
export type BotStatusDescribeBotResponse =
  | (typeof BotStatusDescribeBotResponse)[keyof typeof BotStatusDescribeBotResponse]
  | (string & {});

export const botStatusDescribeBotResponseSchema: EnumSchema<BotStatusDescribeBotResponse> =
  s.enumOf<BotStatusDescribeBotResponse>(BotStatusDescribeBotResponse);
