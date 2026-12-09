import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsSessionGroupBySpecificationSchema,
  type NameAnalyticsSessionGroupBySpecification,
} from "./name-analytics-session-group-by-specification.js";

export type AnalyticsSessionGroupBySpecification = {
  /** Specifies whether to group the session by their end state or their locale. */
  name: NameAnalyticsSessionGroupBySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsSessionGroupBySpecificationSchema: Schema<AnalyticsSessionGroupBySpecification> =
  s.object<AnalyticsSessionGroupBySpecification>(
    {
      name: nameAnalyticsSessionGroupBySpecificationSchema,
    },
    { additionalProperties: s.json() },
  );
