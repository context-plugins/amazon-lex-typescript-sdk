import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to bin the analytics data in ascending or descending order. If this field is
 * left blank, the default order is by the key of the bin in descending order.
 */
export const OrderAnalyticsBinBySpecification = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderAnalyticsBinBySpecification =
  | (typeof OrderAnalyticsBinBySpecification)[keyof typeof OrderAnalyticsBinBySpecification]
  | (string & {});

export const orderAnalyticsBinBySpecificationSchema: EnumSchema<OrderAnalyticsBinBySpecification> =
  s.enumOf<OrderAnalyticsBinBySpecification>(OrderAnalyticsBinBySpecification);
