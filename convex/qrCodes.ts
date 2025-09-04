import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

// Create a new QR code
export const create = mutation({
  args: {
    slug: v.string(),
    targetUrl: v.string(),
    sku: v.optional(v.string()),
    productName: v.optional(v.string()),
    productDescription: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    style: v.optional(v.union(
      v.literal("classic"),
      v.literal("rounded"),
      v.literal("dots"),
      v.literal("custom")
    )),
    errorCorrectionLevel: v.optional(v.union(
      v.literal("L"),
      v.literal("M"),
      v.literal("Q"),
      v.literal("H")
    )),
    logoEnabled: v.optional(v.boolean()),
    logoSize: v.optional(v.number()),
    logoUrl: v.optional(v.string()),
    isActive: v.optional(v.boolean()), // Added isActive
    createdBy: v.optional(v.id("users")), // Made optional for now
    expiresAt: v.optional(v.number()),
    metadata: v.optional(v.object({})),
  },
  handler: async (ctx, args) => {
    // Check if slug already exists
    const existing = await ctx.db
      .query("qrCodes")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();
    
    if (existing) {
      throw new Error("QR code with this slug already exists");
    }

    // Create audit log (commented out for now to simplify)
    // await ctx.db.insert("auditLogs", {
    //   userId: args.createdBy,
    //   action: "create",
    //   resource: "qrCode",
    //   details: { slug: args.slug },
    //   // TODO: Add IP and user agent from request context
    // });

    return await ctx.db.insert("qrCodes", {
      slug: args.slug,
      targetUrl: args.targetUrl,
      sku: args.sku,
      productName: args.productName,
      productDescription: args.productDescription,
      category: args.category,
      tags: args.tags || [],
      style: args.style || "classic",
      errorCorrectionLevel: args.errorCorrectionLevel || "H",
      logoEnabled: args.logoEnabled || false,
      logoSize: args.logoSize || 10,
      logoUrl: args.logoUrl,
      createdBy: args.createdBy,
      isActive: args.isActive !== undefined ? args.isActive : true,
      expiresAt: args.expiresAt,
      scanCount: 0,
      metadata: args.metadata,
    });
  },
});

// Get all QR codes with pagination
export const list = query({
  args: {
    limit: v.optional(v.number()),
    cursor: v.optional(v.string()),
    createdBy: v.optional(v.id("users")),
    category: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    let q;
    
    if (args.createdBy) {
      q = ctx.db.query("qrCodes").withIndex("by_createdBy", (q) => q.eq("createdBy", args.createdBy!));
    } else if (args.category) {
      q = ctx.db.query("qrCodes").withIndex("by_category", (q) => q.eq("category", args.category!));
    } else if (args.isActive !== undefined) {
      q = ctx.db.query("qrCodes").withIndex("by_isActive", (q) => q.eq("isActive", args.isActive!));
    } else {
      q = ctx.db.query("qrCodes");
    }

    // TODO: Implement cursor-based pagination
    return await q.take(args.limit || 50);
  },
});

// Get QR code by ID
export const get = query({
  args: { id: v.id("qrCodes") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Get QR code by slug
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("qrCodes")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();
  },
});

// Update QR code
export const update = mutation({
  args: {
    id: v.id("qrCodes"),
    slug: v.optional(v.string()),
    targetUrl: v.optional(v.string()),
    sku: v.optional(v.string()),
    productName: v.optional(v.string()),
    productDescription: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    style: v.optional(v.union(
      v.literal("classic"),
      v.literal("rounded"),
      v.literal("dots"),
      v.literal("custom")
    )),
    errorCorrectionLevel: v.optional(v.union(
      v.literal("L"),
      v.literal("M"),
      v.literal("Q"),
      v.literal("H")
    )),
    logoEnabled: v.optional(v.boolean()),
    logoSize: v.optional(v.number()),
    isActive: v.optional(v.boolean()),
    expiresAt: v.optional(v.number()),
    metadata: v.optional(v.object({})),
    userId: v.id("users"), // for audit log
  },
  handler: async (ctx, args) => {
    const { id, userId, ...updates } = args;

    // Check if slug conflicts with existing QR codes (if slug is being updated)
    if (updates.slug) {
      const existing = await ctx.db
        .query("qrCodes")
        .withIndex("by_slug", (q) => q.eq("slug", updates.slug!))
        .first();
      
      if (existing && existing._id !== id) {
        throw new Error("QR code with this slug already exists");
      }
    }

    // Create audit log
    await ctx.db.insert("auditLogs", {
      userId: userId,
      action: "update",
      resource: "qrCode",
      resourceId: id,
      details: updates,
    });

    return await ctx.db.patch(id, updates);
  },
});

// Delete QR code (soft delete by setting isActive to false)
export const remove = mutation({
  args: {
    id: v.id("qrCodes"),
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    // Create audit log
    await ctx.db.insert("auditLogs", {
      userId: args.userId,
      action: "delete",
      resource: "qrCode",
      resourceId: args.id,
    });

    return await ctx.db.patch(args.id, { isActive: false });
  },
});

// Increment scan count
export const incrementScanCount = mutation({
  args: { id: v.id("qrCodes") },
  handler: async (ctx, args) => {
    const qrCode = await ctx.db.get(args.id);
    if (!qrCode) {
      throw new Error("QR code not found");
    }

    return await ctx.db.patch(args.id, {
      scanCount: qrCode.scanCount + 1,
      lastScannedAt: Date.now(),
    });
  },
});

// Get QR codes by user
export const getByUser = query({
  args: {
    userId: v.id("users"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("qrCodes")
      .withIndex("by_createdBy", (q) => q.eq("createdBy", args.userId))
      .take(args.limit || 50);
  },
});

// Get most scanned QR codes
export const getMostScanned = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("qrCodes")
      .withIndex("by_scanCount")
      .order("desc")
      .take(args.limit || 10);
  },
});

// Search QR codes
export const search = query({
  args: {
    searchTerm: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const allQrCodes = await ctx.db.query("qrCodes").collect();
    
    // Simple text search - in production, you might want to use a more sophisticated search
    const filtered = allQrCodes.filter(qr => 
      qr.slug.toLowerCase().includes(args.searchTerm.toLowerCase()) ||
      qr.productName?.toLowerCase().includes(args.searchTerm.toLowerCase()) ||
      qr.sku?.toLowerCase().includes(args.searchTerm.toLowerCase()) ||
      qr.category?.toLowerCase().includes(args.searchTerm.toLowerCase())
    );

    return filtered.slice(0, args.limit || 50);
  },
});