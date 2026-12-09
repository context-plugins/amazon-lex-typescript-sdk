import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the export. When the status is Completed the export is ready to download. */
export const ExportStatusExportSummary = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ExportStatusExportSummary =
  | (typeof ExportStatusExportSummary)[keyof typeof ExportStatusExportSummary]
  | (string & {});

export const exportStatusExportSummarySchema: EnumSchema<ExportStatusExportSummary> =
  s.enumOf<ExportStatusExportSummary>(ExportStatusExportSummary);
