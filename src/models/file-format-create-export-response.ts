import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format used for the bot or bot locale definition files. */
export const FileFormatCreateExportResponse = {
  LexJson: "LexJson",
  Tsv: "TSV",
  Csv: "CSV",
} as const;
export type FileFormatCreateExportResponse =
  | (typeof FileFormatCreateExportResponse)[keyof typeof FileFormatCreateExportResponse]
  | (string & {});

export const fileFormatCreateExportResponseSchema: EnumSchema<FileFormatCreateExportResponse> =
  s.enumOf<FileFormatCreateExportResponse>(FileFormatCreateExportResponse);
