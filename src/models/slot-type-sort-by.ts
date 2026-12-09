import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeSlotTypeSortBySchema,
  type AttributeSlotTypeSortBy,
} from "./attribute-slot-type-sort-by.js";
import { orderSlotTypeSortBySchema, type OrderSlotTypeSortBy } from "./order-slot-type-sort-by.js";

export type SlotTypeSortBy = {
  /** The attribute to use to sort the list of slot types. */
  attribute: AttributeSlotTypeSortBy;
  /** The order to sort the list. You can say ascending or descending. */
  order: OrderSlotTypeSortBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slotTypeSortBySchema: Schema<SlotTypeSortBy> = s.object<SlotTypeSortBy>(
  {
    attribute: attributeSlotTypeSortBySchema,
    order: orderSlotTypeSortBySchema,
  },
  { additionalProperties: s.json() },
);
