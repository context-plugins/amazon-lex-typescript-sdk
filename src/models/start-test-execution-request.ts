import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiModeStartTestExecutionRequestSchema,
  type ApiModeStartTestExecutionRequest,
} from "./api-mode-start-test-execution-request.js";
import {
  testExecutionModalityVariantXglcjySchema,
  type TestExecutionModalityVariantXglcjy,
} from "./test-execution-modality-variant-xglcjy.js";
import { testExecutionTargetSchema, type TestExecutionTarget } from "./test-execution-target.js";

export type StartTestExecutionRequest = {
  /** The test set Id for the test set execution. */
  testSetId: string;
  target: TestExecutionTarget;
  /**
   * Indicates whether we use streaming or non-streaming APIs for the test set execution. For
   * streaming, StartConversation Runtime API is used. Whereas, for non-streaming,
   * RecognizeUtterance and RecognizeText Amazon Lex Runtime API are used.
   */
  apiMode: ApiModeStartTestExecutionRequest;
  /** Indicates whether audio or text is used. */
  testExecutionModality?: TestExecutionModalityVariantXglcjy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTestExecutionRequestSchema: Schema<StartTestExecutionRequest> =
  s.object<StartTestExecutionRequest>(
    {
      testSetId: s.string(),
      target: testExecutionTargetSchema,
      apiMode: apiModeStartTestExecutionRequestSchema,
      testExecutionModality: s.optional(s.lazy(() => testExecutionModalityVariantXglcjySchema)),
    },
    { additionalProperties: s.json() },
  );
