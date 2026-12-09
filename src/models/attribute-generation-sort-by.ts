import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The attribute by which to sort the generation request information. You can sort by the following
 * attributes. creationStartTime – The time at which the generation request was created.
 * lastUpdatedTime – The time at which the generation request was last updated.
 */
export const AttributeGenerationSortBy = {
  CreationStartTime: "creationStartTime",
  LastUpdatedTime: "lastUpdatedTime",
} as const;
export type AttributeGenerationSortBy =
  | (typeof AttributeGenerationSortBy)[keyof typeof AttributeGenerationSortBy]
  | (string & {});

export const attributeGenerationSortBySchema: EnumSchema<AttributeGenerationSortBy> =
  s.enumOf<AttributeGenerationSortBy>(AttributeGenerationSortBy);
