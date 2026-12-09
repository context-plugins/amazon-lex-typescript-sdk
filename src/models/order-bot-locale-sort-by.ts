import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to sort the bot locales in ascending or descending order. */
export const OrderBotLocaleSortBy = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderBotLocaleSortBy =
  | (typeof OrderBotLocaleSortBy)[keyof typeof OrderBotLocaleSortBy]
  | (string & {});

export const orderBotLocaleSortBySchema: EnumSchema<OrderBotLocaleSortBy> =
  s.enumOf<OrderBotLocaleSortBy>(OrderBotLocaleSortBy);
