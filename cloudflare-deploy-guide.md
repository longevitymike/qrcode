# Cloudflare Pages Deployment Guide for QR Generator

## 🚀 Deployment Steps

### 1. **Connect GitHub to Cloudflare Pages**

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select your account
3. Go to **Workers & Pages** → **Create application** → **Pages**
4. Click **Connect to Git**
5. Authorize Cloudflare to access your GitHub
6. Select repository: `longevitymike/ypweb`
7. Select branch: `qr-generator`

### 2. **Configure Build Settings**

Set these build configurations:

```
Project name: yp-qr-generator
Production branch: qr-generator
Build command: pnpm build
Build output directory: apps/admin/.next
Root directory: /
Environment variables: (see below)
```

### 3. **Add Environment Variables**

In Cloudflare Pages settings, add these environment variables:

```
NEXT_PUBLIC_CONVEX_URL=https://doting-sandpiper-125.convex.cloud
NODE_VERSION=22
```

### 4. **Build Configuration File**

Create a `next.config.js` update for static export:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  },
  // ... rest of your config
}
```

### 5. **Custom Domain Setup**

1. After deployment, go to **Custom domains**
2. Add domain: `qr.youthperformance.com`
3. Cloudflare will provide DNS settings:
   ```
   Type: CNAME
   Name: qr
   Content: yp-qr-generator.pages.dev
   ```

### 6. **Update Convex HTTP Routes**

Update the base URL in your QR codes to use the new domain:
- Development: `http://localhost:3000/qr/[slug]`
- Production: `https://qr.youthperformance.com/qr/[slug]`

## 🔧 Alternative: Cloudflare Workers for QR Redirects

If you want a lighter solution just for QR redirects:

### Deploy Edge Redirect Worker:

```bash
cd apps/edge-redirect

# Update wrangler.toml
cat > wrangler.toml << 'EOF'
name = "yp-qr-redirect"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[env.production]
route = "qr.youthperformance.com/*"

[vars]
CONVEX_URL = "https://doting-sandpiper-125.convex.cloud"
EOF

# Install and deploy
pnpm install
pnpm wrangler login
pnpm wrangler deploy
```

## 📝 Post-Deployment Checklist

- [ ] Verify deployment at `https://yp-qr-generator.pages.dev`
- [ ] Test custom domain `https://qr.youthperformance.com`
- [ ] Create test QR code
- [ ] Scan QR code to verify redirect
- [ ] Check analytics recording in Convex

## 🎯 QR Code URL Structure

After deployment, your QR codes will work like this:

1. QR Code contains: `https://qr.youthperformance.com/qr/product-slug`
2. User scans → Cloudflare handles request
3. App queries Convex for slug details
4. Redirects to target URL
5. Analytics recorded

## 🔒 Security Notes

- Keep `CONVEX_DEPLOYMENT` secret (don't commit)
- Use environment variables for sensitive data
- Enable Cloudflare's security features (DDoS protection, etc.)

## 📊 Monitoring

- Check Cloudflare Analytics for traffic
- Monitor Convex dashboard for database usage
- Set up alerts for errors

---

**Ready to deploy?** Follow these steps in the Cloudflare dashboard!