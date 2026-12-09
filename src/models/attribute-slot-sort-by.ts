import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute to use to sort the list. */
export const AttributeSlotSortBy = {
  SlotName: "SlotName",
  LastUpdatedDateTime: "LastUpdatedDateTime",
} as const;
export type AttributeSlotSortBy =
  | (typeof AttributeSlotSortBy)[keyof typeof AttributeSlotSortBy]
  | (string & {});

export const attributeSlotSortBySchema: EnumSchema<AttributeSlotSortBy> =
  s.enumOf<AttributeSlotSortBy>(AttributeSlotSortBy);
