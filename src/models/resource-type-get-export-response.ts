import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the exported resource. */
export const ResourceTypeGetExportResponse = {
  Bot: "BOT",
  Intent: "INTENT",
  SlotType: "SLOT_TYPE",
} as const;
export type ResourceTypeGetExportResponse =
  | (typeof ResourceTypeGetExportResponse)[keyof typeof ResourceTypeGetExportResponse]
  | (string & {});

export const resourceTypeGetExportResponseSchema: EnumSchema<ResourceTypeGetExportResponse> =
  s.enumOf<ResourceTypeGetExportResponse>(ResourceTypeGetExportResponse);
