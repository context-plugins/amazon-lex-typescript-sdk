import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The slot resolution strategy that Amazon Lex uses to determine the value of the slot. For more
 * information, see PutSlotType.
 */
export const ValueSelectionStrategyPutSlotTypeResponse = {
  OriginalValue: "ORIGINAL_VALUE",
  TopResolution: "TOP_RESOLUTION",
} as const;
export type ValueSelectionStrategyPutSlotTypeResponse =
  | (typeof ValueSelectionStrategyPutSlotTypeResponse)[keyof typeof ValueSelectionStrategyPutSlotTypeResponse]
  | (string & {});

export const valueSelectionStrategyPutSlotTypeResponseSchema: EnumSchema<ValueSelectionStrategyPutSlotTypeResponse> =
  s.enumOf<ValueSelectionStrategyPutSlotTypeResponse>(ValueSelectionStrategyPutSlotTypeResponse);
