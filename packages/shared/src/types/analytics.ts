import { z } from 'zod';

export const ScanEventSchema = z.object({
  id: z.string().uuid(),
  qrCodeId: z.string().uuid(),
  timestamp: z.date(),
  ipHash: z.string(),
  userAgent: z.string(),
  device: z.object({
    type: z.enum(['mobile', 'tablet', 'desktop', 'unknown']),
    os: z.string().optional(),
    browser: z.string().optional(),
  }),
  location: z.object({
    country: z.string().optional(),
    region: z.string().optional(),
    city: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
  }).optional(),
  referrer: z.string().optional(),
  queryParams: z.record(z.string()).optional(),
});

export type ScanEvent = z.infer<typeof ScanEventSchema>;

export const AnalyticsAggregateSchema = z.object({
  qrCodeId: z.string().uuid(),
  date: z.date(),
  totalScans: z.number().int().min(0),
  uniqueScans: z.number().int().min(0),
  deviceBreakdown: z.object({
    mobile: z.number().int().min(0),
    tablet: z.number().int().min(0),
    desktop: z.number().int().min(0),
    unknown: z.number().int().min(0),
  }),
  topCountries: z.array(z.object({
    country: z.string(),
    count: z.number().int().min(0),
  })),
  topCities: z.array(z.object({
    city: z.string(),
    count: z.number().int().min(0),
  })),
  hourlyDistribution: z.array(z.number().int().min(0)).length(24),
});

export type AnalyticsAggregate = z.infer<typeof AnalyticsAggregateSchema>;

export const AnalyticsFilterSchema = z.object({
  qrCodeIds: z.array(z.string().uuid()).optional(),
  startDate: z.date(),
  endDate: z.date(),
  groupBy: z.enum(['hour', 'day', 'week', 'month']).default('day'),
  includeDeviceStats: z.boolean().default(true),
  includeLocationStats: z.boolean().default(true),
});

export type AnalyticsFilter = z.infer<typeof AnalyticsFilterSchema>;