import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  orderBuiltInSlotTypeSortBySchema,
  type OrderBuiltInSlotTypeSortBy,
} from "./order-built-in-slot-type-sort-by.js";

export type BuiltInSlotTypeSortBy = {
  /** The attribute to use to sort the list of built-in intents. @default "SlotTypeSignature" */
  attribute?: "SlotTypeSignature";
  /** The order to sort the list. You can choose ascending or descending. */
  order: OrderBuiltInSlotTypeSortBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const builtInSlotTypeSortBySchema: Schema<BuiltInSlotTypeSortBy> = s.object<BuiltInSlotTypeSortBy>(
  {
    attribute: s.defaulted(s.literal("SlotTypeSignature"), "SlotTypeSignature"),
    order: orderBuiltInSlotTypeSortBySchema,
  },
  { additionalProperties: s.json() },
);
