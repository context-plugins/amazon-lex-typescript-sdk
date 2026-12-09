import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the bot. When the status is available, the version of the bot is ready for use. */
export const BotStatusBotVersionSummary = {
  Creating: "Creating",
  Available: "Available",
  Inactive: "Inactive",
  Deleting: "Deleting",
  Failed: "Failed",
  Versioning: "Versioning",
  Importing: "Importing",
  Updating: "Updating",
} as const;
export type BotStatusBotVersionSummary =
  | (typeof BotStatusBotVersionSummary)[keyof typeof BotStatusBotVersionSummary]
  | (string & {});

export const botStatusBotVersionSummarySchema: EnumSchema<BotStatusBotVersionSummary> =
  s.enumOf<BotStatusBotVersionSummary>(BotStatusBotVersionSummary);
