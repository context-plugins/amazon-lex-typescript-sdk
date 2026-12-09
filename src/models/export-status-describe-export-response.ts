import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the export. When the status is Complete the export archive file is available for
 * download.
 */
export const ExportStatusDescribeExportResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ExportStatusDescribeExportResponse =
  | (typeof ExportStatusDescribeExportResponse)[keyof typeof ExportStatusDescribeExportResponse]
  | (string & {});

export const exportStatusDescribeExportResponseSchema: EnumSchema<ExportStatusDescribeExportResponse> =
  s.enumOf<ExportStatusDescribeExportResponse>(ExportStatusDescribeExportResponse);
