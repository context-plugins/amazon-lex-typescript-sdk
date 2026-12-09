import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sensitivity level for voice activity detection (VAD) configured for the bot locale. */
export const SpeechDetectionSensitivityDescribeBotLocaleResponse = {
  Default: "Default",
  HighNoiseTolerance: "HighNoiseTolerance",
  MaximumNoiseTolerance: "MaximumNoiseTolerance",
} as const;
export type SpeechDetectionSensitivityDescribeBotLocaleResponse =
  | (typeof SpeechDetectionSensitivityDescribeBotLocaleResponse)[keyof typeof SpeechDetectionSensitivityDescribeBotLocaleResponse]
  | (string & {});

export const speechDetectionSensitivityDescribeBotLocaleResponseSchema: EnumSchema<SpeechDetectionSensitivityDescribeBotLocaleResponse> =
  s.enumOf<SpeechDetectionSensitivityDescribeBotLocaleResponse>(
    SpeechDetectionSensitivityDescribeBotLocaleResponse,
  );
