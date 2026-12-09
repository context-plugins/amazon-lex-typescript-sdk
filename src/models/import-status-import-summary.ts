import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the resource. When the status is Completed the resource is ready to build. */
export const ImportStatusImportSummary = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ImportStatusImportSummary =
  | (typeof ImportStatusImportSummary)[keyof typeof ImportStatusImportSummary]
  | (string & {});

export const importStatusImportSummarySchema: EnumSchema<ImportStatusImportSummary> =
  s.enumOf<ImportStatusImportSummary>(ImportStatusImportSummary);
