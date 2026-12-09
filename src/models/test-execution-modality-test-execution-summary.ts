import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the data used for the test execution is written or spoken. */
export const TestExecutionModalityTestExecutionSummary = {
  Text: "Text",
  Audio: "Audio",
} as const;
export type TestExecutionModalityTestExecutionSummary =
  | (typeof TestExecutionModalityTestExecutionSummary)[keyof typeof TestExecutionModalityTestExecutionSummary]
  | (string & {});

export const testExecutionModalityTestExecutionSummarySchema: EnumSchema<TestExecutionModalityTestExecutionSummary> =
  s.enumOf<TestExecutionModalityTestExecutionSummary>(TestExecutionModalityTestExecutionSummary);
