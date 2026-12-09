import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field to use for filtering. The allowed names are IntentId and SlotTypeId. */
export const NameAssociatedTranscriptFilter = {
  IntentId: "IntentId",
  SlotTypeId: "SlotTypeId",
} as const;
export type NameAssociatedTranscriptFilter =
  | (typeof NameAssociatedTranscriptFilter)[keyof typeof NameAssociatedTranscriptFilter]
  | (string & {});

export const nameAssociatedTranscriptFilterSchema: EnumSchema<NameAssociatedTranscriptFilter> =
  s.enumOf<NameAssociatedTranscriptFilter>(NameAssociatedTranscriptFilter);
