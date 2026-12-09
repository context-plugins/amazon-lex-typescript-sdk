import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameBotFilterSchema, type NameBotFilter } from "./name-bot-filter.js";
import { operatorBotFilterSchema, type OperatorBotFilter } from "./operator-bot-filter.js";

export type BotFilter = {
  /** The name of the field to filter the list of bots. */
  name: NameBotFilter;
  /** The value to use for filtering the list of bots. */
  values: string[];
  /**
   * The operator to use for the filter. Specify EQ when the ListBots operation should return only
   * aliases that equal the specified value. Specify CO when the ListBots operation should return
   * aliases that contain the specified value.
   */
  operator: OperatorBotFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const botFilterSchema: Schema<BotFilter> = s.object<BotFilter>(
  {
    name: nameBotFilterSchema,
    values: s.array(s.string()),
    operator: operatorBotFilterSchema,
  },
  { additionalProperties: s.json() },
);
