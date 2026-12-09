import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order to sort the list. You can say ascending or descending. */
export const OrderSlotTypeSortBy = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderSlotTypeSortBy =
  | (typeof OrderSlotTypeSortBy)[keyof typeof OrderSlotTypeSortBy]
  | (string & {});

export const orderSlotTypeSortBySchema: EnumSchema<OrderSlotTypeSortBy> =
  s.enumOf<OrderSlotTypeSortBy>(OrderSlotTypeSortBy);
