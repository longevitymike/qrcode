import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { ScanEvent } from '@yp/shared';

export interface Env {
  QR_CACHE: KVNamespace;
  ANALYTICS_QUEUE: Queue;
  DATABASE_URL: string;
}

interface QRCodeData {
  targetUrl: string;
  isActive: boolean;
  expiresAt?: string;
  metadata?: any;
}

const app = new Hono<{ Bindings: Env }>();

app.use('*', cors());

// Health check endpoint
app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main redirect handler
app.get('/:slug', async (c) => {
  const slug = c.req.param('slug');
  const env = c.env;

  try {
    // Try to get from KV cache first
    let qrData: QRCodeData | null = null;
    const cached = await env.QR_CACHE.get(slug, 'json');
    
    if (cached) {
      qrData = cached as QRCodeData;
    } else {
      // Fallback to database if not in cache
      // In production, this would query Neon PostgreSQL
      // For now, return a 404
      return c.text('QR Code not found', 404);
    }

    // Check if QR code is active
    if (!qrData.isActive) {
      return c.text('This QR code is no longer active', 410);
    }

    // Check if QR code has expired
    if (qrData.expiresAt && new Date(qrData.expiresAt) < new Date()) {
      return c.text('This QR code has expired', 410);
    }

    // Collect analytics data
    const request = c.req;
    const cf = request.raw.cf;
    
    const analyticsEvent: Partial<ScanEvent> = {
      qrCodeId: slug, // In production, this would be the actual UUID
      timestamp: new Date(),
      ipHash: await hashIP(request.headers.get('CF-Connecting-IP') || ''),
      userAgent: request.headers.get('User-Agent') || '',
      device: parseDevice(request.headers.get('User-Agent') || ''),
      location: cf ? {
        country: cf.country as string,
        region: cf.region as string,
        city: cf.city as string,
        latitude: cf.latitude as number,
        longitude: cf.longitude as number,
      } : undefined,
      referrer: request.headers.get('Referer') || undefined,
    };

    // Queue analytics event
    await env.ANALYTICS_QUEUE.send(analyticsEvent);

    // Perform redirect
    return c.redirect(qrData.targetUrl, 301);
  } catch (error) {
    console.error('Error processing QR redirect:', error);
    return c.text('An error occurred', 500);
  }
});

// Admin endpoint to update cache
app.post('/admin/cache/:slug', async (c) => {
  const slug = c.req.param('slug');
  const env = c.env;
  
  // In production, verify admin authentication
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.text('Unauthorized', 401);
  }

  try {
    const body = await c.req.json<QRCodeData>();
    
    // Store in KV with 60 second TTL
    await env.QR_CACHE.put(slug, JSON.stringify(body), {
      expirationTtl: 60,
    });

    return c.json({ success: true, message: 'Cache updated' });
  } catch (error) {
    console.error('Error updating cache:', error);
    return c.text('Failed to update cache', 500);
  }
});

// Admin endpoint to purge cache
app.delete('/admin/cache/:slug', async (c) => {
  const slug = c.req.param('slug');
  const env = c.env;
  
  // In production, verify admin authentication
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.text('Unauthorized', 401);
  }

  try {
    await env.QR_CACHE.delete(slug);
    return c.json({ success: true, message: 'Cache purged' });
  } catch (error) {
    console.error('Error purging cache:', error);
    return c.text('Failed to purge cache', 500);
  }
});

// Helper functions
async function hashIP(ip: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(ip);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 16);
}

function parseDevice(userAgent: string) {
  const isMobile = /Mobile|Android|iPhone/i.test(userAgent);
  const isTablet = /iPad|Tablet/i.test(userAgent);
  const isDesktop = !isMobile && !isTablet;
  
  let os = 'unknown';
  if (/Windows/i.test(userAgent)) os = 'Windows';
  else if (/Mac OS/i.test(userAgent)) os = 'macOS';
  else if (/Android/i.test(userAgent)) os = 'Android';
  else if (/iOS|iPhone|iPad/i.test(userAgent)) os = 'iOS';
  else if (/Linux/i.test(userAgent)) os = 'Linux';
  
  let browser = 'unknown';
  if (/Chrome/i.test(userAgent) && !/Edg/i.test(userAgent)) browser = 'Chrome';
  else if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) browser = 'Safari';
  else if (/Firefox/i.test(userAgent)) browser = 'Firefox';
  else if (/Edg/i.test(userAgent)) browser = 'Edge';
  
  return {
    type: isDesktop ? 'desktop' as const : isTablet ? 'tablet' as const : 'mobile' as const,
    os,
    browser,
  };
}

export default app;