import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy to use when there is a name conflict between the imported resource and an existing
 * resource. When the merge strategy is FailOnConflict existing resources are not overwritten and
 * the import fails.
 */
export const MergeStrategyStartImportRequest = {
  Overwrite: "Overwrite",
  FailOnConflict: "FailOnConflict",
  Append: "Append",
} as const;
export type MergeStrategyStartImportRequest =
  | (typeof MergeStrategyStartImportRequest)[keyof typeof MergeStrategyStartImportRequest]
  | (string & {});

export const mergeStrategyStartImportRequestSchema: EnumSchema<MergeStrategyStartImportRequest> =
  s.enumOf<MergeStrategyStartImportRequest>(MergeStrategyStartImportRequest);
