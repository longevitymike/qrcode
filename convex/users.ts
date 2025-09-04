import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create a new user
export const create = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    picture: v.optional(v.string()),
    role: v.optional(v.union(
      v.literal("admin"),
      v.literal("editor"),
      v.literal("viewer")
    )),
    permissions: v.optional(v.array(v.string())),
    metadata: v.optional(v.object({})),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
    
    if (existing) {
      throw new Error("User with this email already exists");
    }

    return await ctx.db.insert("users", {
      email: args.email,
      name: args.name,
      picture: args.picture,
      role: args.role || "viewer",
      permissions: args.permissions || [],
      isActive: true,
      metadata: args.metadata,
    });
  },
});

// Get user by ID
export const get = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Get user by email
export const getByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
  },
});

// Update user
export const update = mutation({
  args: {
    id: v.id("users"),
    name: v.optional(v.string()),
    picture: v.optional(v.string()),
    role: v.optional(v.union(
      v.literal("admin"),
      v.literal("editor"),
      v.literal("viewer")
    )),
    permissions: v.optional(v.array(v.string())),
    isActive: v.optional(v.boolean()),
    metadata: v.optional(v.object({})),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await ctx.db.patch(id, updates);
  },
});

// Update last login timestamp
export const updateLastLogin = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.id, {
      lastLoginAt: Date.now(),
    });
  },
});

// List all users (admin function)
export const list = query({
  args: {
    limit: v.optional(v.number()),
    role: v.optional(v.union(
      v.literal("admin"),
      v.literal("editor"),
      v.literal("viewer")
    )),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    let q;
    
    if (args.role) {
      q = ctx.db.query("users").withIndex("by_role", (q) => q.eq("role", args.role!));
    } else if (args.isActive !== undefined) {
      q = ctx.db.query("users").withIndex("by_isActive", (q) => q.eq("isActive", args.isActive!));
    } else {
      q = ctx.db.query("users");
    }

    return await q.take(args.limit || 50);
  },
});

// Deactivate user (soft delete)
export const deactivate = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.id, { isActive: false });
  },
});

// Activate user
export const activate = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.id, { isActive: true });
  },
});

// Create or update user (for OAuth flows)
export const upsert = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    picture: v.optional(v.string()),
    metadata: v.optional(v.object({})),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (existing) {
      // Update existing user
      await ctx.db.patch(existing._id, {
        name: args.name,
        picture: args.picture,
        lastLoginAt: Date.now(),
        metadata: args.metadata,
      });
      return existing._id;
    } else {
      // Create new user
      return await ctx.db.insert("users", {
        email: args.email,
        name: args.name,
        picture: args.picture,
        role: "viewer", // Default role for new users
        permissions: [],
        isActive: true,
        lastLoginAt: Date.now(),
        metadata: args.metadata,
      });
    }
  },
});

// Get user statistics
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const allUsers = await ctx.db.query("users").collect();
    
    const stats = {
      total: allUsers.length,
      active: allUsers.filter(u => u.isActive).length,
      inactive: allUsers.filter(u => !u.isActive).length,
      byRole: {
        admin: allUsers.filter(u => u.role === "admin").length,
        editor: allUsers.filter(u => u.role === "editor").length,
        viewer: allUsers.filter(u => u.role === "viewer").length,
      },
      recentLogins: allUsers.filter(u => 
        u.lastLoginAt && u.lastLoginAt > Date.now() - 7 * 24 * 60 * 60 * 1000
      ).length, // Last 7 days
    };

    return stats;
  },
});