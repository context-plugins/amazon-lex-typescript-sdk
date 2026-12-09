import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameAnalyticsBinKeySchema, type NameAnalyticsBinKey } from "./name-analytics-bin-key.js";

export type AnalyticsBinKey = {
  /** The criterion by which to bin the results. */
  name?: NameAnalyticsBinKey;
  /** The value of the criterion that defines the bin. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsBinKeySchema: Schema<AnalyticsBinKey> = s.object<AnalyticsBinKey>(
  {
    name: s.optional(s.lazy(() => nameAnalyticsBinKeySchema)),
    value: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
