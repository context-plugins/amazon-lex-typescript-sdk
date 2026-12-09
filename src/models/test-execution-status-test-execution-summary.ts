import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the test execution. */
export const TestExecutionStatusTestExecutionSummary = {
  Pending: "Pending",
  Waiting: "Waiting",
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type TestExecutionStatusTestExecutionSummary =
  | (typeof TestExecutionStatusTestExecutionSummary)[keyof typeof TestExecutionStatusTestExecutionSummary]
  | (string & {});

export const testExecutionStatusTestExecutionSummarySchema: EnumSchema<TestExecutionStatusTestExecutionSummary> =
  s.enumOf<TestExecutionStatusTestExecutionSummary>(TestExecutionStatusTestExecutionSummary);
