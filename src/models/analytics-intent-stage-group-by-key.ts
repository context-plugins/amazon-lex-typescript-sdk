import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsIntentStageGroupByKeySchema,
  type NameAnalyticsIntentStageGroupByKey,
} from "./name-analytics-intent-stage-group-by-key.js";

export type AnalyticsIntentStageGroupByKey = {
  /** A category by which the intent stage analytics were grouped. */
  name?: NameAnalyticsIntentStageGroupByKey;
  /** A member of the category by which the intent stage analytics were grouped. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsIntentStageGroupByKeySchema: Schema<AnalyticsIntentStageGroupByKey> =
  s.object<AnalyticsIntentStageGroupByKey>(
    {
      name: s.optional(s.lazy(() => nameAnalyticsIntentStageGroupByKeySchema)),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
