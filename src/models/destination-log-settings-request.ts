import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Where the logs will be delivered. Text logs are delivered to a CloudWatch Logs log group. Audio
 * logs are delivered to an S3 bucket.
 */
export const DestinationLogSettingsRequest = {
  CloudwatchLogs: "CLOUDWATCH_LOGS",
  S3: "S3",
} as const;
export type DestinationLogSettingsRequest =
  | (typeof DestinationLogSettingsRequest)[keyof typeof DestinationLogSettingsRequest]
  | (string & {});

export const destinationLogSettingsRequestSchema: EnumSchema<DestinationLogSettingsRequest> =
  s.enumOf<DestinationLogSettingsRequest>(DestinationLogSettingsRequest);
