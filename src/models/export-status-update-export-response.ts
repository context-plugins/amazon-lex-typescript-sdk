import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the export. When the status is Completed the export archive is available for
 * download.
 */
export const ExportStatusUpdateExportResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ExportStatusUpdateExportResponse =
  | (typeof ExportStatusUpdateExportResponse)[keyof typeof ExportStatusUpdateExportResponse]
  | (string & {});

export const exportStatusUpdateExportResponseSchema: EnumSchema<ExportStatusUpdateExportResponse> =
  s.enumOf<ExportStatusUpdateExportResponse>(ExportStatusUpdateExportResponse);
