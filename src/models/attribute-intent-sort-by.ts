import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute to use to sort the list of intents. */
export const AttributeIntentSortBy = {
  IntentName: "IntentName",
  LastUpdatedDateTime: "LastUpdatedDateTime",
} as const;
export type AttributeIntentSortBy =
  | (typeof AttributeIntentSortBy)[keyof typeof AttributeIntentSortBy]
  | (string & {});

export const attributeIntentSortBySchema: EnumSchema<AttributeIntentSortBy> =
  s.enumOf<AttributeIntentSortBy>(AttributeIntentSortBy);
