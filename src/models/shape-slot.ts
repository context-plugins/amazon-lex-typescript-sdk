import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When the shape value is List, it indicates that the values field contains a list of slot values.
 * When the value is Scalar, it indicates that the value field contains a single value.
 */
export const ShapeSlot = {
  Scalar: "Scalar",
  List: "List",
  Composite: "Composite",
} as const;
export type ShapeSlot = (typeof ShapeSlot)[keyof typeof ShapeSlot] | (string & {});

export const shapeSlotSchema: EnumSchema<ShapeSlot> = s.enumOf<ShapeSlot>(ShapeSlot);
