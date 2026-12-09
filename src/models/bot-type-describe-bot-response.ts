import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the bot that was described. */
export const BotTypeDescribeBotResponse = {
  Bot: "Bot",
  BotNetwork: "BotNetwork",
} as const;
export type BotTypeDescribeBotResponse =
  | (typeof BotTypeDescribeBotResponse)[keyof typeof BotTypeDescribeBotResponse]
  | (string & {});

export const botTypeDescribeBotResponseSchema: EnumSchema<BotTypeDescribeBotResponse> =
  s.enumOf<BotTypeDescribeBotResponse>(BotTypeDescribeBotResponse);
