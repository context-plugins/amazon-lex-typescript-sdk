import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the bot to be updated. */
export const BotTypeUpdateBotRequest = {
  Bot: "Bot",
  BotNetwork: "BotNetwork",
} as const;
export type BotTypeUpdateBotRequest =
  | (typeof BotTypeUpdateBotRequest)[keyof typeof BotTypeUpdateBotRequest]
  | (string & {});

export const botTypeUpdateBotRequestSchema: EnumSchema<BotTypeUpdateBotRequest> =
  s.enumOf<BotTypeUpdateBotRequest>(BotTypeUpdateBotRequest);
