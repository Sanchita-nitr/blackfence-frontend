import { z } from 'zod';

// Vendor statistics schema
export const vendorStatSchema = z.object({
  data: z.object({
    easm: z.object({
      totalVendorsMonitored: z.number(),
      threatsIdentified: z.number(),
      vendorsWithActiveThreads: z.number(),
      criticalVendors: z.number(),
    }),
    breach: z.object({
      totalVendorsMonitored: z.number(),
      threatsIdentified: z.number(),
      vendorsWithActiveThreads: z.number(),
      criticalVendors: z.number(),
    }),
  }),
});

// Individual record in the vendor details response
export const vendorDetailRecordSchema = z.object({
  _id: z.string().optional(),
  date: z.string().optional().nullable(),
  ipAddress: z.string().optional(),
  url: z.string().optional(),
  service: z.string().optional(),
  details: z.string().optional().nullable(),
  snapshot: z.string().optional().nullable(),
  vulnerability: z.string().optional(),
  typeOfAttack: z.string().optional().nullable(),
  remediation: z.string().optional().nullable(),
  vendorName: z.string().optional().nullable(),
  severity: z.string().optional(),
  threattype: z.string().optional(),
  status: z.string().optional(),
  sourceFile: z.string().optional(),
  sheetName: z.string().optional(),
  company: z.string().optional(),
});

// Data object containing records and statistics
export const vendorDetailsDataSchema = z.object({
  records: z.array(vendorDetailRecordSchema),
  totalThreats: z.number(),
  uniqueThreats: z.number().optional(),
  totalCriticalThreats: z.number().optional(),
  breachEasmSplit: z
    .object({
      easm: z.number(),
      breach: z.number(),
    })
    .optional(),
});

// Full API response wrapper
export const vendorDetailsResponseSchema = z.object({
  data: vendorDetailsDataSchema,
});

// Vendor threat stats schema
export const vendorThreatStatSchema = z.object({
  vendorName: z.string(),
  totalThreats: z.number(),
  mostFrequentAttackType: z.string(),
  mostFrequentAttackTypeCount: z.number(),
  severityOfThatAttack: z.string(),
});

// Array of vendor threat stats
export const vendorThreatStatsArraySchema = z.array(vendorThreatStatSchema);

// Individual threat distribution entry
export const threatDistributionEntrySchema = z.object({
  severity: z.string(),
  count: z.number(),
  percent: z.number(),
});

// Threat distribution object
export const threatDistributionSchema = z.object({
  total: z.number(),
  distribution: z.array(threatDistributionEntrySchema),
});

// Individual attack distribution entry
export const attackDistributionEntrySchema = z.object({
  count: z.number(),
  percent: z.number(),
});

// Attack distribution object (record)
export const attackDistributionSchema = z.record(
  z.string(),
  attackDistributionEntrySchema
);

// Individual vendor list entry
export const vendorListEntrySchema = z.object({
  totalThreats: z.number(),
  easmThreats: z.number(),
  breachThreats: z.number(),
  lastDetected: z.string().nullable(),
  riskRating: z.string(),
  vendorName: z.string(),
  country: z.union([z.string(), z.null()]),
  industry: z.union([z.string(), z.null()]),
});

// Vendor list object
export const vendorListSchema = z.object({
  total: z.number(),
  vendors: z.array(vendorListEntrySchema),
  vendorList: z.array(z.string()),
  severityList: z.array(z.string()),
  countryList: z.array(z.string()),
  industryList: z.array(z.string()),
});

// Detailed vendor record
export const detailedVendorRecordSchema = z.object({
  _id: z.string(),
  date: z.string(),
  ipaddress: z.string().optional().nullable(),
  url: z.string(),
  service: z.string(),
  details: z.string(),
  snapshot: z.string().optional().nullable(),
  vulnerability: z.string(),
  typeOfAttack: z.string(),
  remediation: z.string(),
  vendorName: z.string(),
  severity: z.string(),
  ip: z.string().optional().nullable(),
  Address: z.string().optional().nullable(),
  threattype: z.string().optional().catch('Unknown'),
  status: z.string(),
  country: z.string().nullable().optional(),
  industry: z.string().nullable().optional(),
});

// Summary schema
export const summarySchema = z.object({
  vendorName: z.string(),
  overallRiskRating: z.string().nullable().optional().catch('Low'),
  latestDate: z.string().nullable().optional().catch(new Date().toISOString()),
});

// Detailed vendor details data
export const detailedVendorDetailsDataSchema = z.object({
  records: z.array(detailedVendorRecordSchema),
  totalThreats: z.number(),
  uniqueThreats: z.number(),
  totalCriticalThreats: z.number(),
  overallThreat: z.string().nullable().optional().catch('Unknown'),
  summary: summarySchema.optional(),
});

// Vendor details schema
export const VendorDetailsSchema = z.object({
  _id: z.string(),
  date: z.string().datetime(),
  ipAddress: z.string().min(1).optional(),
  url: z.string().min(1).optional(),
  service: z.string().optional(),
  details: z.string().optional().nullable(),
  snapshot: z.string().optional().nullable(),
  vulnerability: z.string().optional(),
  typeOfAttack: z.string().optional().nullable(),
  remediation: z.string().optional().nullable(),
  vendorName: z.string().optional().nullable(),
  severity: z.string().optional().nullable(),
  ip: z.string().optional().nullable(),
  Address: z.string().optional().nullable(),
  threattype: z.string().optional().catch('Unknown'),
});

// Vendor details response schema
export const VendorDetailsRespSchema = z.object({
  total: z.number(),
  records: z.array(VendorDetailsSchema),
  severityList: z.array(z.string()).optional(),
  vendorList: z.array(z.string()).optional(),
  uniqueThreatList: z.array(z.string()).optional(),
});

// Vendor heatmap schemas
export const vendorHeatmapSeveritiesSchema = z.object({
  Critical: z.number(),
  High: z.number(),
  Medium: z.number(),
  Low: z.number(),
});

export const vendorHeatmapVendorSchema = z.object({
  vendorName: z.string(),
  total: z.number(),
  severities: vendorHeatmapSeveritiesSchema,
});

export const vendorHeatmapSchema = z.object({
  top10vendors: z.array(vendorHeatmapVendorSchema),
  severityList: z.array(z.string()),
});
