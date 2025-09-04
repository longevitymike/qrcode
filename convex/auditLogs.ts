import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create an audit log entry
export const create = mutation({
  args: {
    userId: v.optional(v.id("users")),
    action: v.string(),
    resource: v.string(),
    resourceId: v.optional(v.string()),
    details: v.optional(v.object({})),
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("auditLogs", args);
  },
});

// Get audit logs with filtering
export const list = query({
  args: {
    limit: v.optional(v.number()),
    userId: v.optional(v.id("users")),
    action: v.optional(v.string()),
    resource: v.optional(v.string()),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let q;
    
    if (args.userId) {
      q = ctx.db.query("auditLogs").withIndex("by_user", (q) => q.eq("userId", args.userId));
    } else if (args.action) {
      q = ctx.db.query("auditLogs").withIndex("by_action", (q) => q.eq("action", args.action!));
    } else if (args.resource) {
      q = ctx.db.query("auditLogs").withIndex("by_resource", (q) => q.eq("resource", args.resource!));
    } else {
      q = ctx.db.query("auditLogs");
    }

    const logs = await q.order("desc").take(args.limit || 100);

    // Filter by date range if provided
    const filteredLogs = logs.filter(log => {
      if (args.startDate && log._creationTime < args.startDate) return false;
      if (args.endDate && log._creationTime > args.endDate) return false;
      return true;
    });

    // Enrich with user information
    const enrichedLogs = await Promise.all(
      filteredLogs.map(async (log) => {
        const user = log.userId ? await ctx.db.get(log.userId) : null;
        return {
          ...log,
          user: user ? {
            name: (user as any).name,
            email: (user as any).email,
          } : null,
        };
      })
    );

    return enrichedLogs;
  },
});

// Get audit logs for a specific resource
export const getByResource = query({
  args: {
    resource: v.string(),
    resourceId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const logs = await ctx.db
      .query("auditLogs")
      .withIndex("by_resource", (q) => q.eq("resource", args.resource))
      .order("desc")
      .take(args.limit || 50);

    // Filter by resourceId
    const filteredLogs = logs.filter(log => log.resourceId === args.resourceId);

    // Enrich with user information
    const enrichedLogs = await Promise.all(
      filteredLogs.map(async (log) => {
        const user = log.userId ? await ctx.db.get(log.userId) : null;
        return {
          ...log,
          user: user ? {
            name: (user as any).name,
            email: (user as any).email,
          } : null,
        };
      })
    );

    return enrichedLogs;
  },
});

// Get audit log statistics
export const getStats = query({
  args: {
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const logs = await ctx.db.query("auditLogs").collect();

    // Filter by date range if provided
    const filteredLogs = logs.filter(log => {
      if (args.startDate && log._creationTime < args.startDate) return false;
      if (args.endDate && log._creationTime > args.endDate) return false;
      return true;
    });

    const stats = {
      total: filteredLogs.length,
      byAction: {} as Record<string, number>,
      byResource: {} as Record<string, number>,
      byUser: {} as Record<string, number>,
      timeline: [] as Array<{ date: string; count: number }>,
    };

    // Calculate stats
    filteredLogs.forEach(log => {
      // By action
      stats.byAction[log.action] = (stats.byAction[log.action] || 0) + 1;

      // By resource
      stats.byResource[log.resource] = (stats.byResource[log.resource] || 0) + 1;

      // By user (if available)
      if (log.userId) {
        stats.byUser[log.userId] = (stats.byUser[log.userId] || 0) + 1;
      }
    });

    // Timeline (group by day)
    const timelineMap = new Map<string, number>();
    filteredLogs.forEach(log => {
      const date = new Date(log._creationTime).toISOString().split('T')[0];
      timelineMap.set(date, (timelineMap.get(date) || 0) + 1);
    });

    stats.timeline = Array.from(timelineMap.entries())
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return stats;
  },
});

// Clean up old audit logs (can be run periodically)
export const cleanup = mutation({
  args: {
    olderThanDays: v.number(), // Delete logs older than X days
  },
  handler: async (ctx, args) => {
    const cutoffDate = Date.now() - (args.olderThanDays * 24 * 60 * 60 * 1000);
    
    const allLogs = await ctx.db.query("auditLogs").collect();
    const oldLogs = allLogs.filter(log => log._creationTime < cutoffDate);

    await Promise.all(oldLogs.map(log => ctx.db.delete(log._id)));

    return oldLogs.length;
  },
});

// Get recent activity for dashboard
export const getRecentActivity = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const logs = await ctx.db
      .query("auditLogs")
      .order("desc")
      .take(args.limit || 20);

    // Enrich with user information
    const enrichedLogs = await Promise.all(
      logs.map(async (log) => {
        const user = log.userId ? await ctx.db.get(log.userId) : null;
        return {
          ...log,
          user: user ? {
            name: (user as any).name,
            email: (user as any).email,
            picture: (user as any).picture,
          } : null,
        };
      })
    );

    return enrichedLogs;
  },
});