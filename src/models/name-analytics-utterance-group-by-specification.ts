import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to group the utterances by their text or their state. */
export const NameAnalyticsUtteranceGroupBySpecification = {
  UtteranceText: "UtteranceText",
  UtteranceState: "UtteranceState",
} as const;
export type NameAnalyticsUtteranceGroupBySpecification =
  | (typeof NameAnalyticsUtteranceGroupBySpecification)[keyof typeof NameAnalyticsUtteranceGroupBySpecification]
  | (string & {});

export const nameAnalyticsUtteranceGroupBySpecificationSchema: EnumSchema<NameAnalyticsUtteranceGroupBySpecification> =
  s.enumOf<NameAnalyticsUtteranceGroupBySpecification>(NameAnalyticsUtteranceGroupBySpecification);
