import { z } from 'zod';

/**
 * Individual report record schema
 */
export const ReportHistoryRecordSchema = z.object({
  _id: z.string().min(1),

  reportFormat: z
    .string()
    .min(1)
    .refine((v) => typeof v === 'string' && v.length > 0, {
      message: 'reportFormat must be a non-empty string',
    }), // Example value: "ZIP". Use z.enum([...]) for stricter values

  description: z.string().optional(),

  displayName: z.string().min(1),

  reportType: z
    .string()
    .min(1)
    .refine((v) => typeof v === 'string' && v.length > 0, {
      message: 'reportType must be a non-empty string',
    }), // Example: "EASM"

  status: z.string(), // adjust allowed statuses as needed

  fileURL: z.string().optional().nullable(),

  reportId: z.string().uuid(),

  isDeleted: z.boolean(),

  vendorList: z.array(z.string().min(1)).nonempty(),

  createdAt: z.string().refine((s) => !Number.isNaN(Date.parse(s)), {
    message: 'createdAt must be a valid ISO date string',
  }),

  updatedAt: z.string().refine((s) => !Number.isNaN(Date.parse(s)), {
    message: 'updatedAt must be a valid ISO date string',
  }),
});

/**
 * Top-level response schema
 */
export const ReportsHistoryResponseSchema = z.object({
  total: z.number().int().nonnegative(),
  records: z.array(ReportHistoryRecordSchema),
});
