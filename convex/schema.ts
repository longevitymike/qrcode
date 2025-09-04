import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Users table for authentication and authorization
  users: defineTable({
    email: v.string(),
    name: v.string(),
    picture: v.optional(v.string()),
    role: v.union(
      v.literal("admin"),
      v.literal("editor"),
      v.literal("viewer")
    ),
    permissions: v.array(v.string()),
    isActive: v.boolean(),
    lastLoginAt: v.optional(v.number()), // timestamp
    metadata: v.optional(v.object({})),
  })
    .index("by_email", ["email"])
    .index("by_role", ["role"])
    .index("by_isActive", ["isActive"]),

  // QR Codes table
  qrCodes: defineTable({
    slug: v.string(),
    targetUrl: v.string(),
    sku: v.optional(v.string()),
    productName: v.optional(v.string()),
    productDescription: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.array(v.string()),
    style: v.union(
      v.literal("classic"),
      v.literal("rounded"),
      v.literal("dots"),
      v.literal("custom")
    ),
    errorCorrectionLevel: v.union(
      v.literal("L"),
      v.literal("M"),
      v.literal("Q"),
      v.literal("H")
    ),
    logoEnabled: v.boolean(),
    logoSize: v.number(),
    logoUrl: v.optional(v.string()), // URL or base64 data URL for logo
    createdBy: v.optional(v.id("users")), // Made optional for demo without auth
    isActive: v.boolean(),
    expiresAt: v.optional(v.number()), // timestamp
    scanCount: v.number(),
    lastScannedAt: v.optional(v.number()), // timestamp
    metadata: v.optional(v.object({})),
  })
    .index("by_slug", ["slug"])
    .index("by_sku", ["sku"])
    .index("by_category", ["category"])
    .index("by_createdBy", ["createdBy"])
    .index("by_isActive", ["isActive"])
    .index("by_scanCount", ["scanCount"]),

  // Scan Events for analytics
  scanEvents: defineTable({
    qrCodeId: v.id("qrCodes"),
    ipHash: v.string(),
    userAgent: v.string(),
    deviceType: v.union(
      v.literal("mobile"),
      v.literal("tablet"),
      v.literal("desktop"),
      v.literal("unknown")
    ),
    deviceOs: v.optional(v.string()),
    deviceBrowser: v.optional(v.string()),
    country: v.optional(v.string()),
    region: v.optional(v.string()),
    city: v.optional(v.string()),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    referrer: v.optional(v.string()),
    queryParams: v.optional(v.object({})),
  })
    .index("by_qrCode", ["qrCodeId"])
    .index("by_ipHash", ["ipHash"])
    .index("by_deviceType", ["deviceType"])
    .index("by_country", ["country"]),

  // Analytics Aggregates for performance
  analyticsAggregates: defineTable({
    qrCodeId: v.id("qrCodes"),
    date: v.string(), // ISO date string (YYYY-MM-DD)
    totalScans: v.number(),
    uniqueScans: v.number(),
    mobileScans: v.number(),
    tabletScans: v.number(),
    desktopScans: v.number(),
    unknownScans: v.number(),
    topCountries: v.array(v.object({
      country: v.string(),
      count: v.number(),
    })),
    topCities: v.array(v.object({
      city: v.string(),
      count: v.number(),
    })),
    hourlyDistribution: v.array(v.number()), // 24 elements for each hour
  })
    .index("by_qrCode_date", ["qrCodeId", "date"])
    .index("by_date", ["date"])
    .index("by_qrCode", ["qrCodeId"]),

  // Sessions for authentication
  sessions: defineTable({
    userId: v.id("users"),
    token: v.string(),
    expiresAt: v.number(), // timestamp
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  })
    .index("by_token", ["token"])
    .index("by_user", ["userId"])
    .index("by_expires", ["expiresAt"]),

  // Audit logs for compliance and debugging
  auditLogs: defineTable({
    userId: v.optional(v.id("users")),
    action: v.string(), // e.g., "create", "update", "delete", "scan"
    resource: v.string(), // e.g., "qrCode", "user", "analytics"
    resourceId: v.optional(v.string()),
    details: v.optional(v.any()), // Allow any object structure for flexible logging
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_action", ["action"])
    .index("by_resource", ["resource"])
});