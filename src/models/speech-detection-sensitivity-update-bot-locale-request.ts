import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new sensitivity level for voice activity detection (VAD) in the bot locale. This setting
 * helps optimize speech recognition accuracy by adjusting how the system responds to background
 * noise during voice interactions.
 */
export const SpeechDetectionSensitivityUpdateBotLocaleRequest = {
  Default: "Default",
  HighNoiseTolerance: "HighNoiseTolerance",
  MaximumNoiseTolerance: "MaximumNoiseTolerance",
} as const;
export type SpeechDetectionSensitivityUpdateBotLocaleRequest =
  | (typeof SpeechDetectionSensitivityUpdateBotLocaleRequest)[keyof typeof SpeechDetectionSensitivityUpdateBotLocaleRequest]
  | (string & {});

export const speechDetectionSensitivityUpdateBotLocaleRequestSchema: EnumSchema<SpeechDetectionSensitivityUpdateBotLocaleRequest> =
  s.enumOf<SpeechDetectionSensitivityUpdateBotLocaleRequest>(
    SpeechDetectionSensitivityUpdateBotLocaleRequest,
  );
