import { z } from "zod";

export const licenseKindSchema = z.enum([
  "original",
  "cc0",
  "cc-by",
  "licensed-commercial",
  "custom-licensed",
]);

export const licenseMetadataSchema = z.object({
  kind: licenseKindSchema,
  owner: z.string().min(1),
  attribution: z.string().optional(),
  sourceUrl: z.string().url().optional(),
  commercialUse: z.boolean(),
  notes: z.string().optional(),
});

export type LicenseKind = z.infer<typeof licenseKindSchema>;
export type LicenseMetadata = z.infer<typeof licenseMetadataSchema>;

export const originalPlatformLicense: LicenseMetadata = {
  kind: "original",
  owner: "Velune",
  commercialUse: true,
  notes: "Original platform artwork. No branded or proprietary characters.",
};
