import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the import process. When the status is Completed the resource is imported and ready
 * for use.
 */
export const ImportStatusDescribeImportResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ImportStatusDescribeImportResponse =
  | (typeof ImportStatusDescribeImportResponse)[keyof typeof ImportStatusDescribeImportResponse]
  | (string & {});

export const importStatusDescribeImportResponseSchema: EnumSchema<ImportStatusDescribeImportResponse> =
  s.enumOf<ImportStatusDescribeImportResponse>(ImportStatusDescribeImportResponse);
