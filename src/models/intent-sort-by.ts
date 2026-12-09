import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeIntentSortBySchema, type AttributeIntentSortBy } from "./attribute-intent-sort-by.js";
import { orderVariantLynldaSchema, type OrderVariantLynlda } from "./order-variant-lynlda.js";

export type IntentSortBy = {
  /** The attribute to use to sort the list of intents. */
  attribute: AttributeIntentSortBy;
  /** The order to sort the list. You can choose ascending or descending. */
  order: OrderVariantLynlda;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intentSortBySchema: Schema<IntentSortBy> = s.object<IntentSortBy>(
  {
    attribute: attributeIntentSortBySchema,
    order: orderVariantLynldaSchema,
  },
  { additionalProperties: s.json() },
);
