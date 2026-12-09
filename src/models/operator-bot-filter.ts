import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use for the filter. Specify EQ when the ListBots operation should return only
 * aliases that equal the specified value. Specify CO when the ListBots operation should return
 * aliases that contain the specified value.
 */
export const OperatorBotFilter = {
  Co: "CO",
  Eq: "EQ",
  Ne: "NE",
} as const;
export type OperatorBotFilter = (typeof OperatorBotFilter)[keyof typeof OperatorBotFilter] | (string & {});

export const operatorBotFilterSchema: EnumSchema<OperatorBotFilter> =
  s.enumOf<OperatorBotFilter>(OperatorBotFilter);
