import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSlotTypeFilterSchema, type NameSlotTypeFilter } from "./name-slot-type-filter.js";
import { operatorSlotTypeFilterSchema, type OperatorSlotTypeFilter } from "./operator-slot-type-filter.js";

export type SlotTypeFilter = {
  /** The name of the field to use for filtering. */
  name: NameSlotTypeFilter;
  /** The value to use to filter the response. */
  values: string[];
  /**
   * The operator to use for the filter. Specify EQ when the ListSlotTypes operation should return
   * only aliases that equal the specified value. Specify CO when the ListSlotTypes operation should
   * return aliases that contain the specified value.
   */
  operator: OperatorSlotTypeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slotTypeFilterSchema: Schema<SlotTypeFilter> = s.object<SlotTypeFilter>(
  {
    name: nameSlotTypeFilterSchema,
    values: s.array(s.string()),
    operator: operatorSlotTypeFilterSchema,
  },
  { additionalProperties: s.json() },
);
