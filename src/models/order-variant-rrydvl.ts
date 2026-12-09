import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to sort the results in ascending or descending order. */
export const OrderVariantRrydvl = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderVariantRrydvl = (typeof OrderVariantRrydvl)[keyof typeof OrderVariantRrydvl] | (string & {});

export const orderVariantRrydvlSchema: EnumSchema<OrderVariantRrydvl> =
  s.enumOf<OrderVariantRrydvl>(OrderVariantRrydvl);
