import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether audio or text is used. */
export const TestExecutionModalityVariantXglcjy = {
  Text: "Text",
  Audio: "Audio",
} as const;
export type TestExecutionModalityVariantXglcjy =
  | (typeof TestExecutionModalityVariantXglcjy)[keyof typeof TestExecutionModalityVariantXglcjy]
  | (string & {});

export const testExecutionModalityVariantXglcjySchema: EnumSchema<TestExecutionModalityVariantXglcjy> =
  s.enumOf<TestExecutionModalityVariantXglcjy>(TestExecutionModalityVariantXglcjy);
