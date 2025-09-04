import { pgTable, uuid, varchar, text, timestamp, boolean, integer, jsonb, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const qrCodes = pgTable('qr_codes', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 50 }).notNull().unique(),
  targetUrl: text('target_url').notNull(),
  sku: varchar('sku', { length: 100 }),
  productName: varchar('product_name', { length: 255 }),
  productDescription: text('product_description'),
  category: varchar('category', { length: 100 }),
  tags: jsonb('tags').default([]).$type<string[]>(),
  style: varchar('style', { length: 20 }).notNull().default('classic'),
  errorCorrectionLevel: varchar('error_correction_level', { length: 1 }).notNull().default('H'),
  logoEnabled: boolean('logo_enabled').notNull().default(false),
  logoSize: integer('logo_size').notNull().default(10),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  createdBy: uuid('created_by').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  expiresAt: timestamp('expires_at'),
  scanCount: integer('scan_count').notNull().default(0),
  lastScannedAt: timestamp('last_scanned_at'),
  metadata: jsonb('metadata').default({}),
}, (table) => {
  return {
    slugIdx: uniqueIndex('qr_codes_slug_idx').on(table.slug),
    skuIdx: index('qr_codes_sku_idx').on(table.sku),
    categoryIdx: index('qr_codes_category_idx').on(table.category),
    createdByIdx: index('qr_codes_created_by_idx').on(table.createdBy),
    isActiveIdx: index('qr_codes_is_active_idx').on(table.isActive),
    createdAtIdx: index('qr_codes_created_at_idx').on(table.createdAt),
  };
});

export const qrCodesRelations = relations(qrCodes, ({ one, many }) => ({
  creator: one(users, {
    fields: [qrCodes.createdBy],
    references: [users.id],
  }),
  scanEvents: many(scanEvents),
}));

import { users } from './users';
import { scanEvents } from './analytics';