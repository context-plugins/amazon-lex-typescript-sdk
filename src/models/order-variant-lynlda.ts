import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order to sort the list. You can choose ascending or descending. */
export const OrderVariantLynlda = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderVariantLynlda = (typeof OrderVariantLynlda)[keyof typeof OrderVariantLynlda] | (string & {});

export const orderVariantLynldaSchema: EnumSchema<OrderVariantLynlda> =
  s.enumOf<OrderVariantLynlda>(OrderVariantLynlda);
