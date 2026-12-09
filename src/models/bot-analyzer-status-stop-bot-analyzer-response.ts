import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated status of the analysis. The status will be Stopping and will eventually transition to
 * Stopped. Valid Values: Processing | Available | Failed | Stopping | Stopped
 */
export const BotAnalyzerStatusStopBotAnalyzerResponse = {
  Processing: "Processing",
  Available: "Available",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type BotAnalyzerStatusStopBotAnalyzerResponse =
  | (typeof BotAnalyzerStatusStopBotAnalyzerResponse)[keyof typeof BotAnalyzerStatusStopBotAnalyzerResponse]
  | (string & {});

export const botAnalyzerStatusStopBotAnalyzerResponseSchema: EnumSchema<BotAnalyzerStatusStopBotAnalyzerResponse> =
  s.enumOf<BotAnalyzerStatusStopBotAnalyzerResponse>(BotAnalyzerStatusStopBotAnalyzerResponse);
