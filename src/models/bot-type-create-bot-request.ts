import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of a bot to create. */
export const BotTypeCreateBotRequest = {
  Bot: "Bot",
  BotNetwork: "BotNetwork",
} as const;
export type BotTypeCreateBotRequest =
  | (typeof BotTypeCreateBotRequest)[keyof typeof BotTypeCreateBotRequest]
  | (string & {});

export const botTypeCreateBotRequestSchema: EnumSchema<BotTypeCreateBotRequest> =
  s.enumOf<BotTypeCreateBotRequest>(BotTypeCreateBotRequest);
