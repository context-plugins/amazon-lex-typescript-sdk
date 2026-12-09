import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the bot. When the status is Available, the bot version is ready for use.
 */
export const BotStatusDescribeBotVersionResponse = {
  Creating: "Creating",
  Available: "Available",
  Inactive: "Inactive",
  Deleting: "Deleting",
  Failed: "Failed",
  Versioning: "Versioning",
  Importing: "Importing",
  Updating: "Updating",
} as const;
export type BotStatusDescribeBotVersionResponse =
  | (typeof BotStatusDescribeBotVersionResponse)[keyof typeof BotStatusDescribeBotVersionResponse]
  | (string & {});

export const botStatusDescribeBotVersionResponseSchema: EnumSchema<BotStatusDescribeBotVersionResponse> =
  s.enumOf<BotStatusDescribeBotVersionResponse>(BotStatusDescribeBotVersionResponse);
