import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportResourceSpecificationSchema,
  type ExportResourceSpecification,
} from "./export-resource-specification.js";
import { exportStatusSchema, type ExportStatus } from "./export-status.js";
import {
  fileFormatCreateExportResponseSchema,
  type FileFormatCreateExportResponse,
} from "./file-format-create-export-response.js";

export type CreateExportResponse = {
  /** An identifier for a specific request to create an export. */
  exportId?: string;
  resourceSpecification?: ExportResourceSpecification;
  /** The file format used for the bot or bot locale definition files. */
  fileFormat?: FileFormatCreateExportResponse;
  /**
   * The status of the export. When the status is Completed, you can use the DescribeExport
   * operation to get the pre-signed S3 URL link to your exported bot or bot locale.
   */
  exportStatus?: ExportStatus;
  /** The date and time that the request to export a bot was created. */
  creationDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExportResponseSchema: Schema<CreateExportResponse> = s.object<CreateExportResponse>(
  {
    exportId: s.optional(s.string()),
    resourceSpecification: s.optional(s.lazy(() => exportResourceSpecificationSchema)),
    fileFormat: s.optional(s.lazy(() => fileFormatCreateExportResponseSchema)),
    exportStatus: s.optional(s.lazy(() => exportStatusSchema)),
    creationDateTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
