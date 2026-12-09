import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether audio or text is used for the updated test set. */
export const ModalityUpdateTestSetResponse = {
  Text: "Text",
  Audio: "Audio",
} as const;
export type ModalityUpdateTestSetResponse =
  | (typeof ModalityUpdateTestSetResponse)[keyof typeof ModalityUpdateTestSetResponse]
  | (string & {});

export const modalityUpdateTestSetResponseSchema: EnumSchema<ModalityUpdateTestSetResponse> =
  s.enumOf<ModalityUpdateTestSetResponse>(ModalityUpdateTestSetResponse);
