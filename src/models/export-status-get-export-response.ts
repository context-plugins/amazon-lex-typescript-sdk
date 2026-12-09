import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the export. IN_PROGRESS - The export is in progress. READY - The export is
 * complete. FAILED - The export could not be completed.
 */
export const ExportStatusGetExportResponse = {
  InProgress: "IN_PROGRESS",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type ExportStatusGetExportResponse =
  | (typeof ExportStatusGetExportResponse)[keyof typeof ExportStatusGetExportResponse]
  | (string & {});

export const exportStatusGetExportResponseSchema: EnumSchema<ExportStatusGetExportResponse> =
  s.enumOf<ExportStatusGetExportResponse>(ExportStatusGetExportResponse);
