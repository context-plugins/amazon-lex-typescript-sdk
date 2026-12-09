import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use for the filter. Specify EQ when the ListSlots operation should return only
 * aliases that equal the specified value. Specify CO when the ListSlots operation should return
 * aliases that contain the specified value.
 */
export const OperatorSlotFilter = {
  Co: "CO",
  Eq: "EQ",
} as const;
export type OperatorSlotFilter = (typeof OperatorSlotFilter)[keyof typeof OperatorSlotFilter] | (string & {});

export const operatorSlotFilterSchema: EnumSchema<OperatorSlotFilter> =
  s.enumOf<OperatorSlotFilter>(OperatorSlotFilter);
