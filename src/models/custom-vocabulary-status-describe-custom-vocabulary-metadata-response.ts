import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the custom vocabulary. If the status is Ready the custom vocabulary is ready to
 * use.
 */
export const CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse = {
  Ready: "Ready",
  Deleting: "Deleting",
  Exporting: "Exporting",
  Importing: "Importing",
  Creating: "Creating",
} as const;
export type CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse =
  | (typeof CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse)[keyof typeof CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse]
  | (string & {});

export const customVocabularyStatusDescribeCustomVocabularyMetadataResponseSchema: EnumSchema<CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse> =
  s.enumOf<CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse>(
    CustomVocabularyStatusDescribeCustomVocabularyMetadataResponse,
  );
