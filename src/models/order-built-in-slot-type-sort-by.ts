import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order to sort the list. You can choose ascending or descending. */
export const OrderBuiltInSlotTypeSortBy = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderBuiltInSlotTypeSortBy =
  | (typeof OrderBuiltInSlotTypeSortBy)[keyof typeof OrderBuiltInSlotTypeSortBy]
  | (string & {});

export const orderBuiltInSlotTypeSortBySchema: EnumSchema<OrderBuiltInSlotTypeSortBy> =
  s.enumOf<OrderBuiltInSlotTypeSortBy>(OrderBuiltInSlotTypeSortBy);
