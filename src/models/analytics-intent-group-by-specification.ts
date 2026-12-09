import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsIntentGroupBySpecificationSchema,
  type NameAnalyticsIntentGroupBySpecification,
} from "./name-analytics-intent-group-by-specification.js";

export type AnalyticsIntentGroupBySpecification = {
  /** Specifies whether to group the intent stages by their name or their end state. */
  name: NameAnalyticsIntentGroupBySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsIntentGroupBySpecificationSchema: Schema<AnalyticsIntentGroupBySpecification> =
  s.object<AnalyticsIntentGroupBySpecification>(
    {
      name: nameAnalyticsIntentGroupBySpecificationSchema,
    },
    { additionalProperties: s.json() },
  );
