import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of a bot that was created. */
export const BotTypeCreateBotResponse = {
  Bot: "Bot",
  BotNetwork: "BotNetwork",
} as const;
export type BotTypeCreateBotResponse =
  | (typeof BotTypeCreateBotResponse)[keyof typeof BotTypeCreateBotResponse]
  | (string & {});

export const botTypeCreateBotResponseSchema: EnumSchema<BotTypeCreateBotResponse> =
  s.enumOf<BotTypeCreateBotResponse>(BotTypeCreateBotResponse);
