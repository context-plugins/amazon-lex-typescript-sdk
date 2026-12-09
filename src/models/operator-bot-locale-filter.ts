import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use for the filter. Specify EQ when the ListBotLocales operation should return
 * only aliases that equal the specified value. Specify CO when the ListBotLocales operation should
 * return aliases that contain the specified value.
 */
export const OperatorBotLocaleFilter = {
  Co: "CO",
  Eq: "EQ",
} as const;
export type OperatorBotLocaleFilter =
  | (typeof OperatorBotLocaleFilter)[keyof typeof OperatorBotLocaleFilter]
  | (string & {});

export const operatorBotLocaleFilterSchema: EnumSchema<OperatorBotLocaleFilter> =
  s.enumOf<OperatorBotLocaleFilter>(OperatorBotLocaleFilter);
