import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format used in the export files. */
export const FileFormatExportSummary = {
  LexJson: "LexJson",
  Tsv: "TSV",
  Csv: "CSV",
} as const;
export type FileFormatExportSummary =
  | (typeof FileFormatExportSummary)[keyof typeof FileFormatExportSummary]
  | (string & {});

export const fileFormatExportSummarySchema: EnumSchema<FileFormatExportSummary> =
  s.enumOf<FileFormatExportSummary>(FileFormatExportSummary);
