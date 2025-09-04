import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

// Record a scan event
export const recordScan = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    // Record the scan event
    const scanEventId = await ctx.db.insert("scanEvents", args);

    // Update QR code scan count
    const qrCode = await ctx.db.get(args.qrCodeId);
    if (qrCode) {
      await ctx.db.patch(args.qrCodeId, {
        scanCount: qrCode.scanCount + 1,
        lastScannedAt: Date.now(),
      });
    }

    // Create audit log for the scan
    await ctx.db.insert("auditLogs", {
      action: "scan",
      resource: "qrCode",
      resourceId: args.qrCodeId,
      details: {
        deviceType: args.deviceType,
        country: args.country,
        city: args.city,
      },
      ipAddress: args.ipHash, // Note: This is hashed for privacy
    });

    return scanEventId;
  },
});

// Get scan events for a QR code
export const getScanEvents = query({
  args: {
    qrCodeId: v.id("qrCodes"),
    limit: v.optional(v.number()),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let q = ctx.db
      .query("scanEvents")
      .withIndex("by_qrCode", (q) => q.eq("qrCodeId", args.qrCodeId));

    // TODO: Add date filtering when Convex supports it
    return await q.take(args.limit || 100);
  },
});

// Get analytics summary for a QR code
export const getAnalyticsSummary = query({
  args: {
    qrCodeId: v.id("qrCodes"),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const scanEvents = await ctx.db
      .query("scanEvents")
      .withIndex("by_qrCode", (q) => q.eq("qrCodeId", args.qrCodeId))
      .collect();

    // Filter by date range if provided
    const filteredEvents = scanEvents.filter(event => {
      if (args.startDate && event._creationTime < args.startDate) return false;
      if (args.endDate && event._creationTime > args.endDate) return false;
      return true;
    });

    // Calculate analytics
    const totalScans = filteredEvents.length;
    const uniqueScans = new Set(filteredEvents.map(e => e.ipHash)).size;

    // Device breakdown
    const deviceBreakdown = filteredEvents.reduce((acc, event) => {
      acc[event.deviceType] = (acc[event.deviceType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Country breakdown
    const countryStats = filteredEvents
      .filter(e => e.country)
      .reduce((acc, event) => {
        const country = event.country!;
        acc[country] = (acc[country] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const topCountries = Object.entries(countryStats)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([country, count]) => ({ country, count }));

    // City breakdown
    const cityStats = filteredEvents
      .filter(e => e.city)
      .reduce((acc, event) => {
        const city = event.city!;
        acc[city] = (acc[city] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const topCities = Object.entries(cityStats)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([city, count]) => ({ city, count }));

    // Hourly distribution (24 hours)
    const hourlyDistribution = new Array(24).fill(0);
    filteredEvents.forEach(event => {
      const hour = new Date(event._creationTime).getHours();
      hourlyDistribution[hour]++;
    });

    return {
      totalScans,
      uniqueScans,
      deviceBreakdown: {
        mobile: deviceBreakdown.mobile || 0,
        tablet: deviceBreakdown.tablet || 0,
        desktop: deviceBreakdown.desktop || 0,
        unknown: deviceBreakdown.unknown || 0,
      },
      topCountries,
      topCities,
      hourlyDistribution,
      dateRange: {
        startDate: args.startDate || (filteredEvents[0]?._creationTime),
        endDate: args.endDate || Date.now(),
      },
    };
  },
});

// Get analytics for multiple QR codes
export const getMultipleAnalytics = query({
  args: {
    qrCodeIds: v.array(v.id("qrCodes")),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const results = await Promise.all(
      args.qrCodeIds.map(async (qrCodeId) => {
        const summary = await ctx.db
          .query("scanEvents")
          .withIndex("by_qrCode", (q) => q.eq("qrCodeId", qrCodeId))
          .collect();

        const filteredEvents = summary.filter(event => {
          if (args.startDate && event._creationTime < args.startDate) return false;
          if (args.endDate && event._creationTime > args.endDate) return false;
          return true;
        });

        return {
          qrCodeId,
          totalScans: filteredEvents.length,
          uniqueScans: new Set(filteredEvents.map(e => e.ipHash)).size,
        };
      })
    );

    return results;
  },
});

// Get recent scan activity (for activity feed)
export const getRecentActivity = query({
  args: {
    limit: v.optional(v.number()),
    userId: v.optional(v.id("users")), // Filter by user's QR codes
  },
  handler: async (ctx, args) => {
    let userQrCodes: Id<"qrCodes">[] | undefined;

    if (args.userId) {
      const qrCodes = await ctx.db
        .query("qrCodes")
        .withIndex("by_createdBy", (q) => q.eq("createdBy", args.userId!))
        .collect();
      userQrCodes = qrCodes.map(qr => qr._id);
    }

    const recentScans = await ctx.db
      .query("scanEvents")
      .order("desc")
      .take(args.limit || 50);

    // Filter by user's QR codes if specified
    const filteredScans = userQrCodes
      ? recentScans.filter(scan => userQrCodes.includes(scan.qrCodeId))
      : recentScans;

    // Enrich with QR code information
    const enrichedActivity = await Promise.all(
      filteredScans.map(async (scan) => {
        const qrCode = await ctx.db.get(scan.qrCodeId);
        return {
          ...scan,
          qrCode: qrCode ? {
            slug: qrCode.slug,
            productName: qrCode.productName,
          } : null,
        };
      })
    );

    return enrichedActivity;
  },
});

// Get analytics aggregates (for performance)
export const getAggregatesByDate = query({
  args: {
    qrCodeId: v.id("qrCodes"),
    startDate: v.string(), // ISO date string
    endDate: v.string(),   // ISO date string
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("analyticsAggregates")
      .withIndex("by_qrCode_date", (q) => 
        q.eq("qrCodeId", args.qrCodeId)
         .gte("date", args.startDate)
         .lte("date", args.endDate)
      )
      .collect();
  },
});

// Create or update daily aggregate (typically run by a scheduled function)
export const updateDailyAggregate = mutation({
  args: {
    qrCodeId: v.id("qrCodes"),
    date: v.string(), // ISO date string (YYYY-MM-DD)
  },
  handler: async (ctx, args) => {
    // Get all scans for this QR code on this date
    const startOfDay = new Date(args.date + "T00:00:00Z").getTime();
    const endOfDay = new Date(args.date + "T23:59:59Z").getTime();

    const scanEvents = await ctx.db
      .query("scanEvents")
      .withIndex("by_qrCode", (q) => q.eq("qrCodeId", args.qrCodeId))
      .collect();

    const dayScans = scanEvents.filter(
      event => event._creationTime >= startOfDay && event._creationTime <= endOfDay
    );

    if (dayScans.length === 0) {
      return null; // No scans to aggregate
    }

    // Calculate aggregates
    const totalScans = dayScans.length;
    const uniqueScans = new Set(dayScans.map(e => e.ipHash)).size;
    
    const deviceCounts = dayScans.reduce((acc, scan) => {
      acc[scan.deviceType] = (acc[scan.deviceType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const countryStats = dayScans
      .filter(s => s.country)
      .reduce((acc, scan) => {
        acc[scan.country!] = (acc[scan.country!] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const cityStats = dayScans
      .filter(s => s.city)
      .reduce((acc, scan) => {
        acc[scan.city!] = (acc[scan.city!] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    const hourlyDistribution = new Array(24).fill(0);
    dayScans.forEach(scan => {
      const hour = new Date(scan._creationTime).getHours();
      hourlyDistribution[hour]++;
    });

    const topCountries = Object.entries(countryStats)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([country, count]) => ({ country, count }));

    const topCities = Object.entries(cityStats)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([city, count]) => ({ city, count }));

    // Check if aggregate already exists
    const existing = await ctx.db
      .query("analyticsAggregates")
      .withIndex("by_qrCode_date", (q) => 
        q.eq("qrCodeId", args.qrCodeId).eq("date", args.date)
      )
      .first();

    const aggregateData = {
      qrCodeId: args.qrCodeId,
      date: args.date,
      totalScans,
      uniqueScans,
      mobileScans: deviceCounts.mobile || 0,
      tabletScans: deviceCounts.tablet || 0,
      desktopScans: deviceCounts.desktop || 0,
      unknownScans: deviceCounts.unknown || 0,
      topCountries,
      topCities,
      hourlyDistribution,
    };

    if (existing) {
      return await ctx.db.patch(existing._id, aggregateData);
    } else {
      return await ctx.db.insert("analyticsAggregates", aggregateData);
    }
  },
});