import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the slot is required or optional. An intent is complete when all required slots are
 * filled.
 */
export const SlotConstraintSlotSummary = {
  Required: "Required",
  Optional: "Optional",
} as const;
export type SlotConstraintSlotSummary =
  | (typeof SlotConstraintSlotSummary)[keyof typeof SlotConstraintSlotSummary]
  | (string & {});

export const slotConstraintSlotSummarySchema: EnumSchema<SlotConstraintSlotSummary> =
  s.enumOf<SlotConstraintSlotSummary>(SlotConstraintSlotSummary);
