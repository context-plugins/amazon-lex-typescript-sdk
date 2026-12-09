import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The locale used for the Amazon Lex V1 bot. */
export const V1BotLocaleStartMigrationResponse = {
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
export type V1BotLocaleStartMigrationResponse =
  | (typeof V1BotLocaleStartMigrationResponse)[keyof typeof V1BotLocaleStartMigrationResponse]
  | (string & {});

export const v1BotLocaleStartMigrationResponseSchema: EnumSchema<V1BotLocaleStartMigrationResponse> =
  s.enumOf<V1BotLocaleStartMigrationResponse>(V1BotLocaleStartMigrationResponse);
