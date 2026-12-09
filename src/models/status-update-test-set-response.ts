import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status for the updated test set. */
export const StatusUpdateTestSetResponse = {
  Importing: "Importing",
  PendingAnnotation: "PendingAnnotation",
  Deleting: "Deleting",
  ValidationError: "ValidationError",
  Ready: "Ready",
} as const;
export type StatusUpdateTestSetResponse =
  | (typeof StatusUpdateTestSetResponse)[keyof typeof StatusUpdateTestSetResponse]
  | (string & {});

export const statusUpdateTestSetResponseSchema: EnumSchema<StatusUpdateTestSetResponse> =
  s.enumOf<StatusUpdateTestSetResponse>(StatusUpdateTestSetResponse);
