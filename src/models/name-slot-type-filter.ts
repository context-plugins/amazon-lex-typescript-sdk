import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field to use for filtering. */
export const NameSlotTypeFilter = {
  SlotTypeName: "SlotTypeName",
  ExternalSourceType: "ExternalSourceType",
} as const;
export type NameSlotTypeFilter = (typeof NameSlotTypeFilter)[keyof typeof NameSlotTypeFilter] | (string & {});

export const nameSlotTypeFilterSchema: EnumSchema<NameSlotTypeFilter> =
  s.enumOf<NameSlotTypeFilter>(NameSlotTypeFilter);
