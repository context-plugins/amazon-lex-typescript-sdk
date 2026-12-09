import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderVariantLynldaSchema, type OrderVariantLynlda } from "./order-variant-lynlda.js";

export type BotSortBy = {
  /** The attribute to use to sort the list of bots. @default "BotName" */
  attribute?: "BotName";
  /** The order to sort the list. You can choose ascending or descending. */
  order: OrderVariantLynlda;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const botSortBySchema: Schema<BotSortBy> = s.object<BotSortBy>(
  {
    attribute: s.defaulted(s.literal("BotName"), "BotName"),
    order: orderVariantLynldaSchema,
  },
  { additionalProperties: s.json() },
);
