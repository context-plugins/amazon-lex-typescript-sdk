import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAnalyticsUtteranceGroupBySpecificationSchema,
  type NameAnalyticsUtteranceGroupBySpecification,
} from "./name-analytics-utterance-group-by-specification.js";

export type AnalyticsUtteranceGroupBySpecification = {
  /** Specifies whether to group the utterances by their text or their state. */
  name: NameAnalyticsUtteranceGroupBySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsUtteranceGroupBySpecificationSchema: Schema<AnalyticsUtteranceGroupBySpecification> =
  s.object<AnalyticsUtteranceGroupBySpecification>(
    {
      name: nameAnalyticsUtteranceGroupBySpecificationSchema,
    },
    { additionalProperties: s.json() },
  );
