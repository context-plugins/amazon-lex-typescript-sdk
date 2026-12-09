import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to group the session by their end state or their locale. */
export const NameAnalyticsSessionGroupBySpecification = {
  ConversationEndState: "ConversationEndState",
  LocaleId: "LocaleId",
} as const;
export type NameAnalyticsSessionGroupBySpecification =
  | (typeof NameAnalyticsSessionGroupBySpecification)[keyof typeof NameAnalyticsSessionGroupBySpecification]
  | (string & {});

export const nameAnalyticsSessionGroupBySpecificationSchema: EnumSchema<NameAnalyticsSessionGroupBySpecification> =
  s.enumOf<NameAnalyticsSessionGroupBySpecification>(NameAnalyticsSessionGroupBySpecification);
