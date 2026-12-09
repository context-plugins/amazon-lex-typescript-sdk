import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsIntentGroupByKeySchema,
  type NameAnalyticsIntentGroupByKey,
} from "./name-analytics-intent-group-by-key.js";

export type AnalyticsIntentGroupByKey = {
  /** A category by which the intent analytics were grouped. */
  name?: NameAnalyticsIntentGroupByKey;
  /** A member of the category by which the intent analytics were grouped. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsIntentGroupByKeySchema: Schema<AnalyticsIntentGroupByKey> =
  s.object<AnalyticsIntentGroupByKey>(
    {
      name: s.optional(s.lazy(() => nameAnalyticsIntentGroupByKeySchema)),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
