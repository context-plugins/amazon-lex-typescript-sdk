import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the test set contains written or spoken data. */
export const ModalityTestSetSummary = {
  Text: "Text",
  Audio: "Audio",
} as const;
export type ModalityTestSetSummary =
  | (typeof ModalityTestSetSummary)[keyof typeof ModalityTestSetSummary]
  | (string & {});

export const modalityTestSetSummarySchema: EnumSchema<ModalityTestSetSummary> =
  s.enumOf<ModalityTestSetSummary>(ModalityTestSetSummary);
