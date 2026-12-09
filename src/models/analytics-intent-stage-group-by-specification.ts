import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsIntentStageGroupBySpecificationSchema,
  type NameAnalyticsIntentStageGroupBySpecification,
} from "./name-analytics-intent-stage-group-by-specification.js";

export type AnalyticsIntentStageGroupBySpecification = {
  /**
   * Specifies whether to group the intent stages by their name or the intent to which the session
   * was switched.
   */
  name: NameAnalyticsIntentStageGroupBySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsIntentStageGroupBySpecificationSchema: Schema<AnalyticsIntentStageGroupBySpecification> =
  s.object<AnalyticsIntentStageGroupBySpecification>(
    {
      name: nameAnalyticsIntentStageGroupBySpecificationSchema,
    },
    { additionalProperties: s.json() },
  );
