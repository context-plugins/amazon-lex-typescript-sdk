import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSlotSortBySchema, type AttributeSlotSortBy } from "./attribute-slot-sort-by.js";
import { orderVariantLynldaSchema, type OrderVariantLynlda } from "./order-variant-lynlda.js";

export type SlotSortBy = {
  /** The attribute to use to sort the list. */
  attribute: AttributeSlotSortBy;
  /** The order to sort the list. You can choose ascending or descending. */
  order: OrderVariantLynlda;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slotSortBySchema: Schema<SlotSortBy> = s.object<SlotSortBy>(
  {
    attribute: attributeSlotSortBySchema,
    order: orderVariantLynldaSchema,
  },
  { additionalProperties: s.json() },
);
