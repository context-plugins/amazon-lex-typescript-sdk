import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute to use to sort the list of slot types. */
export const AttributeSlotTypeSortBy = {
  SlotTypeName: "SlotTypeName",
  LastUpdatedDateTime: "LastUpdatedDateTime",
} as const;
export type AttributeSlotTypeSortBy =
  | (typeof AttributeSlotTypeSortBy)[keyof typeof AttributeSlotTypeSortBy]
  | (string & {});

export const attributeSlotTypeSortBySchema: EnumSchema<AttributeSlotTypeSortBy> =
  s.enumOf<AttributeSlotTypeSortBy>(AttributeSlotTypeSortBy);
