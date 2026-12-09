import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use for the filter. Specify EQ when the ListIntents operation should return only
 * aliases that equal the specified value. Specify CO when the ListIntents operation should return
 * aliases that contain the specified value.
 */
export const OperatorIntentFilter = {
  Co: "CO",
  Eq: "EQ",
} as const;
export type OperatorIntentFilter =
  | (typeof OperatorIntentFilter)[keyof typeof OperatorIntentFilter]
  | (string & {});

export const operatorIntentFilterSchema: EnumSchema<OperatorIntentFilter> =
  s.enumOf<OperatorIntentFilter>(OperatorIntentFilter);
