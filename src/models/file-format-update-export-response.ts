import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The file format used for the files that define the resource. The TSV format is required to export
 * a custom vocabulary only; otherwise use LexJson format.
 */
export const FileFormatUpdateExportResponse = {
  LexJson: "LexJson",
  Tsv: "TSV",
  Csv: "CSV",
} as const;
export type FileFormatUpdateExportResponse =
  | (typeof FileFormatUpdateExportResponse)[keyof typeof FileFormatUpdateExportResponse]
  | (string & {});

export const fileFormatUpdateExportResponseSchema: EnumSchema<FileFormatUpdateExportResponse> =
  s.enumOf<FileFormatUpdateExportResponse>(FileFormatUpdateExportResponse);
