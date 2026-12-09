import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operational status of the replicated bot being monitored. */
export const BotReplicaStatusDescribeBotReplicaResponse = {
  Enabling: "Enabling",
  Enabled: "Enabled",
  Deleting: "Deleting",
  Failed: "Failed",
} as const;
export type BotReplicaStatusDescribeBotReplicaResponse =
  | (typeof BotReplicaStatusDescribeBotReplicaResponse)[keyof typeof BotReplicaStatusDescribeBotReplicaResponse]
  | (string & {});

export const botReplicaStatusDescribeBotReplicaResponseSchema: EnumSchema<BotReplicaStatusDescribeBotReplicaResponse> =
  s.enumOf<BotReplicaStatusDescribeBotReplicaResponse>(BotReplicaStatusDescribeBotReplicaResponse);
