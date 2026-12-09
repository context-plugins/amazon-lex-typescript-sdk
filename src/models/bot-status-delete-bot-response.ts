import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the bot. The status is Deleting while the bot and its associated resources
 * are being deleted.
 */
export const BotStatusDeleteBotResponse = {
  Creating: "Creating",
  Available: "Available",
  Inactive: "Inactive",
  Deleting: "Deleting",
  Failed: "Failed",
  Versioning: "Versioning",
  Importing: "Importing",
  Updating: "Updating",
} as const;
export type BotStatusDeleteBotResponse =
  | (typeof BotStatusDeleteBotResponse)[keyof typeof BotStatusDeleteBotResponse]
  | (string & {});

export const botStatusDeleteBotResponseSchema: EnumSchema<BotStatusDeleteBotResponse> =
  s.enumOf<BotStatusDeleteBotResponse>(BotStatusDeleteBotResponse);
