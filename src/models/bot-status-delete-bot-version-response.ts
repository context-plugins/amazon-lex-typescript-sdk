import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the bot. */
export const BotStatusDeleteBotVersionResponse = {
  Creating: "Creating",
  Available: "Available",
  Inactive: "Inactive",
  Deleting: "Deleting",
  Failed: "Failed",
  Versioning: "Versioning",
  Importing: "Importing",
  Updating: "Updating",
} as const;
export type BotStatusDeleteBotVersionResponse =
  | (typeof BotStatusDeleteBotVersionResponse)[keyof typeof BotStatusDeleteBotVersionResponse]
  | (string & {});

export const botStatusDeleteBotVersionResponseSchema: EnumSchema<BotStatusDeleteBotVersionResponse> =
  s.enumOf<BotStatusDeleteBotVersionResponse>(BotStatusDeleteBotVersionResponse);
