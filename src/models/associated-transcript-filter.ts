import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAssociatedTranscriptFilterSchema,
  type NameAssociatedTranscriptFilter,
} from "./name-associated-transcript-filter.js";

export type AssociatedTranscriptFilter = {
  /** The name of the field to use for filtering. The allowed names are IntentId and SlotTypeId. */
  name: NameAssociatedTranscriptFilter;
  /** The values to use to filter the transcript. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedTranscriptFilterSchema: Schema<AssociatedTranscriptFilter> =
  s.object<AssociatedTranscriptFilter>(
    {
      name: nameAssociatedTranscriptFilterSchema,
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
