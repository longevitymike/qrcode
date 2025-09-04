import { z } from 'zod';

export const QRStylePreset = z.enum(['classic', 'rounded', 'dots', 'custom']);
export type QRStylePreset = z.infer<typeof QRStylePreset>;

export const QRErrorCorrectionLevel = z.enum(['L', 'M', 'Q', 'H']);
export type QRErrorCorrectionLevel = z.infer<typeof QRErrorCorrectionLevel>;

export const QRCodeSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1).max(50),
  targetUrl: z.string().url(),
  sku: z.string().optional(),
  productName: z.string().optional(),
  productDescription: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  style: QRStylePreset.default('classic'),
  errorCorrectionLevel: QRErrorCorrectionLevel.default('H'),
  logoEnabled: z.boolean().default(false),
  logoSize: z.number().min(0).max(20).default(10),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().uuid(),
  isActive: z.boolean().default(true),
  expiresAt: z.date().optional(),
  scanCount: z.number().int().min(0).default(0),
  lastScannedAt: z.date().optional(),
});

export type QRCode = z.infer<typeof QRCodeSchema>;

export const CreateQRCodeSchema = QRCodeSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  scanCount: true,
  lastScannedAt: true,
});

export type CreateQRCode = z.infer<typeof CreateQRCodeSchema>;

export const UpdateQRCodeSchema = CreateQRCodeSchema.partial();
export type UpdateQRCode = z.infer<typeof UpdateQRCodeSchema>;

export const QRGenerationOptionsSchema = z.object({
  size: z.number().min(100).max(2000).default(500),
  margin: z.number().min(0).max(50).default(10),
  color: z.object({
    dark: z.string().regex(/^#[0-9A-F]{6}$/i).default('#000000'),
    light: z.string().regex(/^#[0-9A-F]{6}$/i).default('#FFFFFF'),
  }).default({}),
  imageFormat: z.enum(['svg', 'png']).default('svg'),
  dpi: z.enum(['300', '600', '1200']).optional(),
});

export type QRGenerationOptions = z.infer<typeof QRGenerationOptionsSchema>;