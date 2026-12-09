import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The locale of the Amazon Lex V1 bot that is the source of the migration. */
export const V1BotLocaleMigrationSummary = {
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
export type V1BotLocaleMigrationSummary =
  | (typeof V1BotLocaleMigrationSummary)[keyof typeof V1BotLocaleMigrationSummary]
  | (string & {});

export const v1BotLocaleMigrationSummarySchema: EnumSchema<V1BotLocaleMigrationSummary> =
  s.enumOf<V1BotLocaleMigrationSummary>(V1BotLocaleMigrationSummary);
