import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// Handle QR code redirects and track analytics
http.route({
  path: "/qr/:slug",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    // Extract slug from URL path
    const url = new URL(request.url);
    const pathSegments = url.pathname.split('/');
    const slug = pathSegments[pathSegments.length - 1];
    
    try {
      // Get QR code by slug
      const qrCode = await ctx.runQuery(api.qrCodes.getBySlug, { slug });
      
      if (!qrCode || !qrCode.isActive) {
        return new Response("QR Code not found", { status: 404 });
      }

      // Check if QR code is expired
      if (qrCode.expiresAt && qrCode.expiresAt < Date.now()) {
        return new Response("QR Code expired", { status: 410 });
      }

      // Extract analytics data from request
      const userAgent = request.headers.get("user-agent") || "";
      const referrer = request.headers.get("referer") || undefined;
      const forwardedFor = request.headers.get("x-forwarded-for");
      const realIp = request.headers.get("x-real-ip");
      const ipAddress = forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
      
      // Simple device detection (you might want to use a more sophisticated library)
      const deviceType = getDeviceType(userAgent);
      const { os, browser } = parseUserAgent(userAgent);
      
      // Hash IP for privacy
      const ipHash = await hashIP(ipAddress);

      // Get query parameters
      const url = new URL(request.url);
      const queryParams: Record<string, string> = {};
      url.searchParams.forEach((value, key) => {
        queryParams[key] = value;
      });

      // TODO: Implement geolocation lookup (you might use a service like ipinfo.io)
      // For now, we'll leave location fields empty
      const locationData = {
        country: undefined,
        region: undefined,
        city: undefined,
        latitude: undefined,
        longitude: undefined,
      };

      // Record the scan event
      await ctx.runMutation(api.analytics.recordScan, {
        qrCodeId: qrCode._id,
        ipHash,
        userAgent,
        deviceType,
        deviceOs: os,
        deviceBrowser: browser,
        ...locationData,
        referrer,
        queryParams: Object.keys(queryParams).length > 0 ? queryParams : undefined,
      });

      // Redirect to target URL
      return new Response(null, {
        status: 302,
        headers: {
          "Location": qrCode.targetUrl,
          "Cache-Control": "no-cache, no-store, must-revalidate",
        },
      });

    } catch (error) {
      console.error("Error handling QR redirect:", error);
      return new Response("Internal Server Error", { status: 500 });
    }
  }),
});

// Health check endpoint
http.route({
  path: "/health",
  method: "GET",
  handler: httpAction(async () => {
    return new Response(JSON.stringify({ 
      status: "ok", 
      timestamp: Date.now(),
      service: "qr-analytics"
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }),
});

// Webhook endpoint for external analytics services
http.route({
  path: "/webhook/analytics",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();
      
      // Verify webhook signature if needed
      // const signature = request.headers.get("x-webhook-signature");
      
      // Process webhook data
      // This could be used for additional analytics integration
      
      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Webhook error:", error);
      return new Response("Bad Request", { status: 400 });
    }
  }),
});

export default http;

// Helper functions
function getDeviceType(userAgent: string): "mobile" | "tablet" | "desktop" | "unknown" {
  const ua = userAgent.toLowerCase();
  
  if (/mobile|android|iphone|ipod|blackberry|opera mini|iemobile/i.test(ua)) {
    return "mobile";
  } else if (/tablet|ipad/i.test(ua)) {
    return "tablet";
  } else if (/desktop|windows|macintosh|linux/i.test(ua)) {
    return "desktop";
  } else {
    return "unknown";
  }
}

function parseUserAgent(userAgent: string): { os?: string; browser?: string } {
  const ua = userAgent.toLowerCase();
  
  // Simple OS detection
  let os: string | undefined;
  if (ua.includes("windows")) {
    os = "Windows";
  } else if (ua.includes("macintosh") || ua.includes("mac os")) {
    os = "macOS";
  } else if (ua.includes("linux")) {
    os = "Linux";
  } else if (ua.includes("android")) {
    os = "Android";
  } else if (ua.includes("iphone") || ua.includes("ipad")) {
    os = "iOS";
  }

  // Simple browser detection
  let browser: string | undefined;
  if (ua.includes("chrome") && !ua.includes("edge")) {
    browser = "Chrome";
  } else if (ua.includes("firefox")) {
    browser = "Firefox";
  } else if (ua.includes("safari") && !ua.includes("chrome")) {
    browser = "Safari";
  } else if (ua.includes("edge")) {
    browser = "Edge";
  } else if (ua.includes("opera")) {
    browser = "Opera";
  }

  return { os, browser };
}

// Simple IP hashing for privacy (in production, you might want to use a more robust approach)
async function hashIP(ip: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(ip + "salt"); // Add a salt for security
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
}