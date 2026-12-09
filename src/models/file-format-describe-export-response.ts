import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format used in the files that describe the resource. */
export const FileFormatDescribeExportResponse = {
  LexJson: "LexJson",
  Tsv: "TSV",
  Csv: "CSV",
} as const;
export type FileFormatDescribeExportResponse =
  | (typeof FileFormatDescribeExportResponse)[keyof typeof FileFormatDescribeExportResponse]
  | (string & {});

export const fileFormatDescribeExportResponseSchema: EnumSchema<FileFormatDescribeExportResponse> =
  s.enumOf<FileFormatDescribeExportResponse>(FileFormatDescribeExportResponse);
