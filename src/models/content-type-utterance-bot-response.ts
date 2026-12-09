import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the response. The following values are possible: PlainText – A plain text string.
 * CustomPayload – A response string that you can customize to include data or metadata for your
 * application. SSML – A string that includes Speech Synthesis Markup Language to customize the
 * audio response. ImageResponseCard – An image with buttons that the customer can select. See
 * ImageResponseCard for more information.
 */
export const ContentTypeUtteranceBotResponse = {
  PlainText: "PlainText",
  CustomPayload: "CustomPayload",
  Ssml: "SSML",
  ImageResponseCard: "ImageResponseCard",
} as const;
export type ContentTypeUtteranceBotResponse =
  | (typeof ContentTypeUtteranceBotResponse)[keyof typeof ContentTypeUtteranceBotResponse]
  | (string & {});

export const contentTypeUtteranceBotResponseSchema: EnumSchema<ContentTypeUtteranceBotResponse> =
  s.enumOf<ContentTypeUtteranceBotResponse>(ContentTypeUtteranceBotResponse);
