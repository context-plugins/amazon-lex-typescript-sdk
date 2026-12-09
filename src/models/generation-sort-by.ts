import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeGenerationSortBySchema,
  type AttributeGenerationSortBy,
} from "./attribute-generation-sort-by.js";
import { orderGenerationSortBySchema, type OrderGenerationSortBy } from "./order-generation-sort-by.js";

export type GenerationSortBy = {
  /**
   * The attribute by which to sort the generation request information. You can sort by the
   * following attributes. creationStartTime – The time at which the generation request was created.
   * lastUpdatedTime – The time at which the generation request was last updated.
   */
  attribute: AttributeGenerationSortBy;
  /** The order by which to sort the generation request information. */
  order: OrderGenerationSortBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generationSortBySchema: Schema<GenerationSortBy> = s.object<GenerationSortBy>(
  {
    attribute: attributeGenerationSortBySchema,
    order: orderGenerationSortBySchema,
  },
  { additionalProperties: s.json() },
);
