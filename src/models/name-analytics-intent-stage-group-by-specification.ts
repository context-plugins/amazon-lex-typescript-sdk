import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to group the intent stages by their name or the intent to which the session was
 * switched.
 */
export const NameAnalyticsIntentStageGroupBySpecification = {
  IntentStageName: "IntentStageName",
  SwitchedToIntent: "SwitchedToIntent",
} as const;
export type NameAnalyticsIntentStageGroupBySpecification =
  | (typeof NameAnalyticsIntentStageGroupBySpecification)[keyof typeof NameAnalyticsIntentStageGroupBySpecification]
  | (string & {});

export const nameAnalyticsIntentStageGroupBySpecificationSchema: EnumSchema<NameAnalyticsIntentStageGroupBySpecification> =
  s.enumOf<NameAnalyticsIntentStageGroupBySpecification>(NameAnalyticsIntentStageGroupBySpecification);
