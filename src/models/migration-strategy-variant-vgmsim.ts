import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The strategy used to conduct the migration. */
export const MigrationStrategyVariantVgmsim = {
  CreateNew: "CREATE_NEW",
  UpdateExisting: "UPDATE_EXISTING",
} as const;
export type MigrationStrategyVariantVgmsim =
  | (typeof MigrationStrategyVariantVgmsim)[keyof typeof MigrationStrategyVariantVgmsim]
  | (string & {});

export const migrationStrategyVariantVgmsimSchema: EnumSchema<MigrationStrategyVariantVgmsim> =
  s.enumOf<MigrationStrategyVariantVgmsim>(MigrationStrategyVariantVgmsim);
