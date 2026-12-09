import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to group the intent stages by their name or their end state. */
export const NameAnalyticsIntentGroupBySpecification = {
  IntentName: "IntentName",
  IntentEndState: "IntentEndState",
  IntentLevel: "IntentLevel",
} as const;
export type NameAnalyticsIntentGroupBySpecification =
  | (typeof NameAnalyticsIntentGroupBySpecification)[keyof typeof NameAnalyticsIntentGroupBySpecification]
  | (string & {});

export const nameAnalyticsIntentGroupBySpecificationSchema: EnumSchema<NameAnalyticsIntentGroupBySpecification> =
  s.enumOf<NameAnalyticsIntentGroupBySpecification>(NameAnalyticsIntentGroupBySpecification);
