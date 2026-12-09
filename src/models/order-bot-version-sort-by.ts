import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order to sort the list. You can specify ascending or descending order. */
export const OrderBotVersionSortBy = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderBotVersionSortBy =
  | (typeof OrderBotVersionSortBy)[keyof typeof OrderBotVersionSortBy]
  | (string & {});

export const orderBotVersionSortBySchema: EnumSchema<OrderBotVersionSortBy> =
  s.enumOf<OrderBotVersionSortBy>(OrderBotVersionSortBy);
