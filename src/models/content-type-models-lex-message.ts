import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The content type of the message string. */
export const ContentTypeModelsLexMessage = {
  PlainText: "PlainText",
  Ssml: "SSML",
  CustomPayload: "CustomPayload",
} as const;
export type ContentTypeModelsLexMessage =
  | (typeof ContentTypeModelsLexMessage)[keyof typeof ContentTypeModelsLexMessage]
  | (string & {});

export const contentTypeModelsLexMessageSchema: EnumSchema<ContentTypeModelsLexMessage> =
  s.enumOf<ContentTypeModelsLexMessage>(ContentTypeModelsLexMessage);
