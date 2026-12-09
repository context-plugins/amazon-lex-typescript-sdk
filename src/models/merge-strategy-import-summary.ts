import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy used to merge existing bot or bot locale definitions with the imported definition.
 */
export const MergeStrategyImportSummary = {
  Overwrite: "Overwrite",
  FailOnConflict: "FailOnConflict",
  Append: "Append",
} as const;
export type MergeStrategyImportSummary =
  | (typeof MergeStrategyImportSummary)[keyof typeof MergeStrategyImportSummary]
  | (string & {});

export const mergeStrategyImportSummarySchema: EnumSchema<MergeStrategyImportSummary> =
  s.enumOf<MergeStrategyImportSummary>(MergeStrategyImportSummary);
