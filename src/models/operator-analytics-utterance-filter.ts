import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operation by which to filter the category. The following operations are possible: CO –
 * Contains EQ – Equals GT – Greater than LT – Less than The operators that each filter supports are
 * listed below: BotAlias – EQ. BotVersion – EQ. LocaleId – EQ. Modality – EQ. Channel – EQ.
 * SessionId – EQ. OriginatingRequestId – EQ. UtteranceState – EQ. UtteranceText – EQ, CO.
 */
export const OperatorAnalyticsUtteranceFilter = {
  Eq: "EQ",
  Gt: "GT",
  Lt: "LT",
} as const;
export type OperatorAnalyticsUtteranceFilter =
  | (typeof OperatorAnalyticsUtteranceFilter)[keyof typeof OperatorAnalyticsUtteranceFilter]
  | (string & {});

export const operatorAnalyticsUtteranceFilterSchema: EnumSchema<OperatorAnalyticsUtteranceFilter> =
  s.enumOf<OperatorAnalyticsUtteranceFilter>(OperatorAnalyticsUtteranceFilter);
