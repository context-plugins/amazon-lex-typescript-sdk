import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the operation. When the status is COMPLETE the bot is available in Amazon Lex V2.
 * There may be alerts and warnings that need to be resolved to complete the migration.
 */
export const MigrationStatusMigrationSummary = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type MigrationStatusMigrationSummary =
  | (typeof MigrationStatusMigrationSummary)[keyof typeof MigrationStatusMigrationSummary]
  | (string & {});

export const migrationStatusMigrationSummarySchema: EnumSchema<MigrationStatusMigrationSummary> =
  s.enumOf<MigrationStatusMigrationSummary>(MigrationStatusMigrationSummary);
