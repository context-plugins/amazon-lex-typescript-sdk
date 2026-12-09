import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the analysis. Valid Values: Processing | Available | Failed | Stopping |
 * Stopped
 */
export const BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse = {
  Processing: "Processing",
  Available: "Available",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse =
  | (typeof BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse)[keyof typeof BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse]
  | (string & {});

export const botAnalyzerStatusDescribeBotAnalyzerRecommendationResponseSchema: EnumSchema<BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse> =
  s.enumOf<BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse>(
    BotAnalyzerStatusDescribeBotAnalyzerRecommendationResponse,
  );
