import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order by which to sort the generation request information. */
export const OrderGenerationSortBy = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderGenerationSortBy =
  | (typeof OrderGenerationSortBy)[keyof typeof OrderGenerationSortBy]
  | (string & {});

export const orderGenerationSortBySchema: EnumSchema<OrderGenerationSortBy> =
  s.enumOf<OrderGenerationSortBy>(OrderGenerationSortBy);
