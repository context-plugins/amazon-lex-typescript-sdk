import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator to use for the filter. Specify EQ when the ListSlotTypes operation should return
 * only aliases that equal the specified value. Specify CO when the ListSlotTypes operation should
 * return aliases that contain the specified value.
 */
export const OperatorSlotTypeFilter = {
  Co: "CO",
  Eq: "EQ",
} as const;
export type OperatorSlotTypeFilter =
  | (typeof OperatorSlotTypeFilter)[keyof typeof OperatorSlotTypeFilter]
  | (string & {});

export const operatorSlotTypeFilterSchema: EnumSchema<OperatorSlotTypeFilter> =
  s.enumOf<OperatorSlotTypeFilter>(OperatorSlotTypeFilter);
