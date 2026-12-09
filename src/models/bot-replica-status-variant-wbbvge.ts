import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operational status of the replicated bot generated. */
export const BotReplicaStatusVariantWbbvge = {
  Enabling: "Enabling",
  Enabled: "Enabled",
  Deleting: "Deleting",
  Failed: "Failed",
} as const;
export type BotReplicaStatusVariantWbbvge =
  | (typeof BotReplicaStatusVariantWbbvge)[keyof typeof BotReplicaStatusVariantWbbvge]
  | (string & {});

export const botReplicaStatusVariantWbbvgeSchema: EnumSchema<BotReplicaStatusVariantWbbvge> =
  s.enumOf<BotReplicaStatusVariantWbbvge>(BotReplicaStatusVariantWbbvge);
