import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order of the sort category for the version replicated bots. */
export const OrderBotVersionReplicaSortBy = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;
export type OrderBotVersionReplicaSortBy =
  | (typeof OrderBotVersionReplicaSortBy)[keyof typeof OrderBotVersionReplicaSortBy]
  | (string & {});

export const orderBotVersionReplicaSortBySchema: EnumSchema<OrderBotVersionReplicaSortBy> =
  s.enumOf<OrderBotVersionReplicaSortBy>(OrderBotVersionReplicaSortBy);
