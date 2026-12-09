import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operation by which to filter the category. The following operations are possible: CO –
 * Contains EQ – Equals GT – Greater than LT – Less than The operators that each filter supports are
 * listed below: BotAlias – EQ. BotVersion – EQ. LocaleId – EQ. Modality – EQ. Channel – EQ.
 * Duration – EQ, GT, LT. conversationEndState – EQ, CO. SessionId – EQ. OriginatingRequestId – EQ.
 * IntentPath – EQ.
 */
export const OperatorAnalyticsSessionFilter = {
  Eq: "EQ",
  Gt: "GT",
  Lt: "LT",
} as const;
export type OperatorAnalyticsSessionFilter =
  | (typeof OperatorAnalyticsSessionFilter)[keyof typeof OperatorAnalyticsSessionFilter]
  | (string & {});

export const operatorAnalyticsSessionFilterSchema: EnumSchema<OperatorAnalyticsSessionFilter> =
  s.enumOf<OperatorAnalyticsSessionFilter>(OperatorAnalyticsSessionFilter);
