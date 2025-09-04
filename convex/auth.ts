import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create a session
export const createSession = mutation({
  args: {
    userId: v.id("users"),
    token: v.string(),
    expiresAt: v.number(),
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Clean up expired sessions for this user first
    await cleanupExpiredSessionsForUser(ctx, args.userId);

    return await ctx.db.insert("sessions", args);
  },
});

// Get session by token
export const getSession = query({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_token", (q) => q.eq("token", args.token))
      .first();

    if (!session) {
      return null;
    }

    // Check if session is expired
    if (session.expiresAt < Date.now()) {
      // Note: We cannot call mutations from queries, so we cannot delete the session here
      // The cleanup should be done in a separate mutation
      return null;
    }

    // Get user information
    const user = await ctx.db.get(session.userId);
    if (!user || !user.isActive) {
      return null;
    }

    return {
      session,
      user,
    };
  },
});

// Revoke session
export const revokeSession = mutation({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_token", (q) => q.eq("token", args.token))
      .first();

    if (session) {
      await ctx.db.delete(session._id);
    }

    return true;
  },
});

// Revoke all sessions for a user
export const revokeAllUserSessions = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    await Promise.all(sessions.map(session => ctx.db.delete(session._id)));

    return sessions.length;
  },
});

// Clean up expired sessions for a user
async function cleanupExpiredSessionsForUser(ctx: any, userId: string) {
  const sessions = await ctx.db
    .query("sessions")
    .withIndex("by_user", (q: any) => q.eq("userId", userId))
    .collect();

  const now = Date.now();
  const expiredSessions = sessions.filter((session: any) => session.expiresAt < now);

  await Promise.all(expiredSessions.map((session: any) => ctx.db.delete(session._id)));
}

// Clean up all expired sessions (can be run periodically)
export const cleanupExpiredSessions = mutation({
  args: {},
  handler: async (ctx) => {
    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_expires")
      .collect();

    const now = Date.now();
    const expiredSessions = sessions.filter((session: any) => session.expiresAt < now);

    await Promise.all(expiredSessions.map((session: any) => ctx.db.delete(session._id)));

    return expiredSessions.length;
  },
});

// Get active sessions for a user
export const getUserSessions = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    const now = Date.now();
    return sessions.filter(session => session.expiresAt > now);
  },
});

// Validate user permissions
export const hasPermission = query({
  args: {
    userId: v.id("users"),
    permission: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    
    if (!user || !user.isActive) {
      return false;
    }

    // Admin role has all permissions
    if (user.role === "admin") {
      return true;
    }

    // Check specific permission
    return user.permissions.includes(args.permission);
  },
});

// Check if user can access QR code
export const canAccessQRCode = query({
  args: {
    userId: v.id("users"),
    qrCodeId: v.id("qrCodes"),
    action: v.union(
      v.literal("read"),
      v.literal("write"),
      v.literal("delete")
    ),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    const qrCode = await ctx.db.get(args.qrCodeId);

    if (!user || !user.isActive || !qrCode) {
      return false;
    }

    // Admin can do everything
    if (user.role === "admin") {
      return true;
    }

    // Owner can do everything with their QR codes
    if (qrCode.createdBy === args.userId) {
      return true;
    }

    // Editor can read/write all QR codes but not delete others'
    if (user.role === "editor") {
      return args.action !== "delete";
    }

    // Viewer can only read
    if (user.role === "viewer") {
      return args.action === "read";
    }

    return false;
  },
});