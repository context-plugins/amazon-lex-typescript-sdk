import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the messaging platform. */
export const TypeGetBotChannelAssociationResponse = {
  Facebook: "Facebook",
  Slack: "Slack",
  TwilioSms: "Twilio-Sms",
  Kik: "Kik",
} as const;
export type TypeGetBotChannelAssociationResponse =
  | (typeof TypeGetBotChannelAssociationResponse)[keyof typeof TypeGetBotChannelAssociationResponse]
  | (string & {});

export const typeGetBotChannelAssociationResponseSchema: EnumSchema<TypeGetBotChannelAssociationResponse> =
  s.enumOf<TypeGetBotChannelAssociationResponse>(TypeGetBotChannelAssociationResponse);
