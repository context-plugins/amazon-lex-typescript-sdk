import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the bot in the version that was described. */
export const BotTypeDescribeBotVersionResponse = {
  Bot: "Bot",
  BotNetwork: "BotNetwork",
} as const;
export type BotTypeDescribeBotVersionResponse =
  | (typeof BotTypeDescribeBotVersionResponse)[keyof typeof BotTypeDescribeBotVersionResponse]
  | (string & {});

export const botTypeDescribeBotVersionResponseSchema: EnumSchema<BotTypeDescribeBotVersionResponse> =
  s.enumOf<BotTypeDescribeBotVersionResponse>(BotTypeDescribeBotVersionResponse);
