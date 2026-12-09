import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field to filter the list of bots. */
export const NameBotFilter = {
  BotName: "BotName",
  BotType: "BotType",
} as const;
export type NameBotFilter = (typeof NameBotFilter)[keyof typeof NameBotFilter] | (string & {});

export const nameBotFilterSchema: EnumSchema<NameBotFilter> = s.enumOf<NameBotFilter>(NameBotFilter);
