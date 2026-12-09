import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sensitivity level for voice activity detection (VAD) that was specified for the bot locale.
 */
export const SpeechDetectionSensitivityCreateBotLocaleResponse = {
  Default: "Default",
  HighNoiseTolerance: "HighNoiseTolerance",
  MaximumNoiseTolerance: "MaximumNoiseTolerance",
} as const;
export type SpeechDetectionSensitivityCreateBotLocaleResponse =
  | (typeof SpeechDetectionSensitivityCreateBotLocaleResponse)[keyof typeof SpeechDetectionSensitivityCreateBotLocaleResponse]
  | (string & {});

export const speechDetectionSensitivityCreateBotLocaleResponseSchema: EnumSchema<SpeechDetectionSensitivityCreateBotLocaleResponse> =
  s.enumOf<SpeechDetectionSensitivityCreateBotLocaleResponse>(
    SpeechDetectionSensitivityCreateBotLocaleResponse,
  );
