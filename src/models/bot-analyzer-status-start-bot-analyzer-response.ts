import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the analysis. The initial status is Processing. Valid Values: Processing |
 * Available | Failed | Stopping | Stopped
 */
export const BotAnalyzerStatusStartBotAnalyzerResponse = {
  Processing: "Processing",
  Available: "Available",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type BotAnalyzerStatusStartBotAnalyzerResponse =
  | (typeof BotAnalyzerStatusStartBotAnalyzerResponse)[keyof typeof BotAnalyzerStatusStartBotAnalyzerResponse]
  | (string & {});

export const botAnalyzerStatusStartBotAnalyzerResponseSchema: EnumSchema<BotAnalyzerStatusStartBotAnalyzerResponse> =
  s.enumOf<BotAnalyzerStatusStartBotAnalyzerResponse>(BotAnalyzerStatusStartBotAnalyzerResponse);
