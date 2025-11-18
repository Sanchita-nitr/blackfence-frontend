import { z } from 'zod';

export const IErrorSchema = z.object({
  status: z.number().int(),
  message: z.string(),
  kind: z
    .enum(['http', 'network', 'timeout', 'canceled', 'validation', 'unknown'])
    .optional(),
  code: z.string().optional(),
  requestId: z.string().optional(),
  retryAfterMs: z.number().optional(),

  fieldErrors: z.record(z.string(), z.string()).optional(),

  details: z.record(z.string(), z.unknown()).optional(),
  timestamp: z
    .string()
    .refine((v) => !Number.isNaN(Date.parse(v)), 'Invalid ISO date')
    .optional(),
});
