import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the deletion. When the deletion is complete, the export will no longer be
 * returned by the ListExports operation and calls to the DescribeExport operation with the export
 * identifier will fail.
 */
export const ExportStatusDeleteExportResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ExportStatusDeleteExportResponse =
  | (typeof ExportStatusDeleteExportResponse)[keyof typeof ExportStatusDeleteExportResponse]
  | (string & {});

export const exportStatusDeleteExportResponseSchema: EnumSchema<ExportStatusDeleteExportResponse> =
  s.enumOf<ExportStatusDeleteExportResponse>(ExportStatusDeleteExportResponse);
