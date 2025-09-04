import { pgTable, uuid, timestamp, varchar, text, jsonb, integer, index, date, real } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { qrCodes } from './qr-codes';

export const scanEvents = pgTable('scan_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  qrCodeId: uuid('qr_code_id').notNull().references(() => qrCodes.id, { onDelete: 'cascade' }),
  timestamp: timestamp('timestamp').notNull().defaultNow(),
  ipHash: varchar('ip_hash', { length: 100 }).notNull(),
  userAgent: text('user_agent').notNull(),
  deviceType: varchar('device_type', { length: 20 }).notNull(),
  deviceOs: varchar('device_os', { length: 50 }),
  deviceBrowser: varchar('device_browser', { length: 50 }),
  country: varchar('country', { length: 2 }),
  region: varchar('region', { length: 100 }),
  city: varchar('city', { length: 100 }),
  latitude: real('latitude'),
  longitude: real('longitude'),
  referrer: text('referrer'),
  queryParams: jsonb('query_params').default({}),
}, (table) => {
  return {
    qrCodeIdIdx: index('scan_events_qr_code_id_idx').on(table.qrCodeId),
    timestampIdx: index('scan_events_timestamp_idx').on(table.timestamp),
    ipHashIdx: index('scan_events_ip_hash_idx').on(table.ipHash),
    deviceTypeIdx: index('scan_events_device_type_idx').on(table.deviceType),
    countryIdx: index('scan_events_country_idx').on(table.country),
  };
});

export const analyticsAggregates = pgTable('analytics_aggregates', {
  id: uuid('id').primaryKey().defaultRandom(),
  qrCodeId: uuid('qr_code_id').notNull().references(() => qrCodes.id, { onDelete: 'cascade' }),
  date: date('date').notNull(),
  totalScans: integer('total_scans').notNull().default(0),
  uniqueScans: integer('unique_scans').notNull().default(0),
  mobileScans: integer('mobile_scans').notNull().default(0),
  tabletScans: integer('tablet_scans').notNull().default(0),
  desktopScans: integer('desktop_scans').notNull().default(0),
  unknownScans: integer('unknown_scans').notNull().default(0),
  topCountries: jsonb('top_countries').default([]).$type<{ country: string; count: number }[]>(),
  topCities: jsonb('top_cities').default([]).$type<{ city: string; count: number }[]>(),
  hourlyDistribution: jsonb('hourly_distribution').default([]).$type<number[]>(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => {
  return {
    qrCodeIdDateIdx: index('analytics_aggregates_qr_code_id_date_idx').on(table.qrCodeId, table.date),
    dateIdx: index('analytics_aggregates_date_idx').on(table.date),
  };
});

export const scanEventsRelations = relations(scanEvents, ({ one }) => ({
  qrCode: one(qrCodes, {
    fields: [scanEvents.qrCodeId],
    references: [qrCodes.id],
  }),
}));

export const analyticsAggregatesRelations = relations(analyticsAggregates, ({ one }) => ({
  qrCode: one(qrCodes, {
    fields: [analyticsAggregates.qrCodeId],
    references: [qrCodes.id],
  }),
}));