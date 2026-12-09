import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A list of locales that the slot type supports. */
export const LocaleGetBuiltinSlotTypesRequest = {
  DeDe: "de-DE",
  EnAu: "en-AU",
  EnGb: "en-GB",
  EnIn: "en-IN",
  EnUs: "en-US",
  Es419: "es-419",
  EsEs: "es-ES",
  EsUs: "es-US",
  FrFr: "fr-FR",
  FrCa: "fr-CA",
  ItIt: "it-IT",
  JaJp: "ja-JP",
  KoKr: "ko-KR",
} as const;
export type LocaleGetBuiltinSlotTypesRequest =
  | (typeof LocaleGetBuiltinSlotTypesRequest)[keyof typeof LocaleGetBuiltinSlotTypesRequest]
  | (string & {});

export const localeGetBuiltinSlotTypesRequestSchema: EnumSchema<LocaleGetBuiltinSlotTypesRequest> =
  s.enumOf<LocaleGetBuiltinSlotTypesRequest>(LocaleGetBuiltinSlotTypesRequest);
