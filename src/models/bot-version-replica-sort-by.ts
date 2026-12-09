import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  orderBotVersionReplicaSortBySchema,
  type OrderBotVersionReplicaSortBy,
} from "./order-bot-version-replica-sort-by.js";

export type BotVersionReplicaSortBy = {
  /** The attribute of the sort category for the version replicated bots. @default "BotVersion" */
  attribute?: "BotVersion";
  /** The order of the sort category for the version replicated bots. */
  order: OrderBotVersionReplicaSortBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const botVersionReplicaSortBySchema: Schema<BotVersionReplicaSortBy> =
  s.object<BotVersionReplicaSortBy>(
    {
      attribute: s.defaulted(s.literal("BotVersion"), "BotVersion"),
      order: orderBotVersionReplicaSortBySchema,
    },
    { additionalProperties: s.json() },
  );
