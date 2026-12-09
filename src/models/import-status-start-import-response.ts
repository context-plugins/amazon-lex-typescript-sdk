import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the import. When the status is Complete the bot, bot alias, or custom
 * vocabulary is ready to use.
 */
export const ImportStatusStartImportResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Deleting: "Deleting",
} as const;
export type ImportStatusStartImportResponse =
  | (typeof ImportStatusStartImportResponse)[keyof typeof ImportStatusStartImportResponse]
  | (string & {});

export const importStatusStartImportResponseSchema: EnumSchema<ImportStatusStartImportResponse> =
  s.enumOf<ImportStatusStartImportResponse>(ImportStatusStartImportResponse);
