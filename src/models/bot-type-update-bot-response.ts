import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the bot that was updated. */
export const BotTypeUpdateBotResponse = {
  Bot: "Bot",
  BotNetwork: "BotNetwork",
} as const;
export type BotTypeUpdateBotResponse =
  | (typeof BotTypeUpdateBotResponse)[keyof typeof BotTypeUpdateBotResponse]
  | (string & {});

export const botTypeUpdateBotResponseSchema: EnumSchema<BotTypeUpdateBotResponse> =
  s.enumOf<BotTypeUpdateBotResponse>(BotTypeUpdateBotResponse);
