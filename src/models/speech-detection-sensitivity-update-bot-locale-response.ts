import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated sensitivity level for voice activity detection (VAD) in the bot locale. */
export const SpeechDetectionSensitivityUpdateBotLocaleResponse = {
  Default: "Default",
  HighNoiseTolerance: "HighNoiseTolerance",
  MaximumNoiseTolerance: "MaximumNoiseTolerance",
} as const;
export type SpeechDetectionSensitivityUpdateBotLocaleResponse =
  | (typeof SpeechDetectionSensitivityUpdateBotLocaleResponse)[keyof typeof SpeechDetectionSensitivityUpdateBotLocaleResponse]
  | (string & {});

export const speechDetectionSensitivityUpdateBotLocaleResponseSchema: EnumSchema<SpeechDetectionSensitivityUpdateBotLocaleResponse> =
  s.enumOf<SpeechDetectionSensitivityUpdateBotLocaleResponse>(
    SpeechDetectionSensitivityUpdateBotLocaleResponse,
  );
