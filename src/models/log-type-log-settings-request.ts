import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of logging to enable. Text logs are delivered to a CloudWatch Logs log group. Audio logs
 * are delivered to an S3 bucket.
 */
export const LogTypeLogSettingsRequest = {
  Audio: "AUDIO",
  Text: "TEXT",
} as const;
export type LogTypeLogSettingsRequest =
  | (typeof LogTypeLogSettingsRequest)[keyof typeof LogTypeLogSettingsRequest]
  | (string & {});

export const logTypeLogSettingsRequestSchema: EnumSchema<LogTypeLogSettingsRequest> =
  s.enumOf<LogTypeLogSettingsRequest>(LogTypeLogSettingsRequest);
