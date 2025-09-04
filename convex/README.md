# Convex Database Setup

This directory contains the Convex database configuration, schema, and functions for the QR Code Generator application.

## Structure

```
convex/
├── README.md           # This file
├── schema.ts           # Database schema definition
├── types.ts           # TypeScript type definitions
├── utils.ts           # Utility functions
├── qrCodes.ts         # QR code CRUD operations
├── analytics.ts       # Analytics and scan tracking
├── users.ts           # User management
├── auth.ts            # Authentication and sessions
├── auditLogs.ts       # Audit logging
└── http.ts            # HTTP endpoints for redirects
```

## Schema Overview

### Tables

1. **users** - User accounts and authentication
2. **qrCodes** - QR code definitions and metadata
3. **scanEvents** - Individual scan tracking for analytics
4. **analyticsAggregates** - Pre-computed analytics for performance
5. **sessions** - User sessions for authentication
6. **auditLogs** - System activity logging

## Key Features

### QR Code Management
- Create, read, update, delete QR codes
- Unique slug-based URLs
- Product information and categorization
- Expiration dates and activation status
- Bulk operations and search

### Analytics & Tracking
- Real-time scan event recording
- Device and location tracking (privacy-conscious)
- Hourly, daily, and custom period aggregations
- Geographic and demographic analytics
- Performance optimized with pre-computed aggregates

### User Management & Authentication
- Role-based access control (admin, editor, viewer)
- Session management
- User permissions system
- OAuth integration ready

### Audit Logging
- Complete activity tracking
- Compliance and debugging support
- User action history
- System event logging

## Functions

### QR Codes (`qrCodes.ts`)
- `create` - Create new QR code
- `list` - List QR codes with pagination
- `get` - Get QR code by ID
- `getBySlug` - Get QR code by slug
- `update` - Update QR code
- `remove` - Soft delete QR code
- `incrementScanCount` - Update scan counter
- `search` - Search QR codes

### Analytics (`analytics.ts`)
- `recordScan` - Record a scan event
- `getScanEvents` - Get scan history
- `getAnalyticsSummary` - Get analytics summary
- `getMultipleAnalytics` - Bulk analytics
- `getRecentActivity` - Recent scan activity
- `updateDailyAggregate` - Update daily stats

### Users (`users.ts`)
- `create` - Create new user
- `get` - Get user by ID
- `getByEmail` - Get user by email
- `update` - Update user
- `list` - List all users
- `upsert` - Create or update user (OAuth)

### Authentication (`auth.ts`)
- `createSession` - Create user session
- `getSession` - Validate session
- `revokeSession` - End session
- `hasPermission` - Check permissions
- `canAccessQRCode` - Access control

### HTTP Endpoints (`http.ts`)
- `GET /qr/:slug` - QR code redirect with analytics
- `GET /health` - Health check
- `POST /webhook/analytics` - External webhooks

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install convex
   ```

2. **Configure Environment**
   ```bash
   # Copy environment template
   cp .env.local.example .env.local
   
   # Edit .env.local with your Convex deployment URL
   ```

3. **Initialize Convex**
   ```bash
   npx convex dev --configure
   ```

4. **Generate Types**
   ```bash
   npx convex codegen
   ```

5. **Deploy Functions**
   ```bash
   npx convex deploy
   ```

## Development Workflow

1. **Start Development Server**
   ```bash
   npx convex dev
   ```

2. **Test Functions**
   ```bash
   # Open Convex dashboard
   npx convex dashboard
   
   # View logs
   npx convex logs
   ```

3. **Make Schema Changes**
   - Edit `schema.ts`
   - Run `npx convex codegen`
   - Test in development
   - Deploy when ready

## Production Considerations

### Performance
- Analytics aggregates are pre-computed for performance
- Indexes are optimized for common query patterns
- Consider implementing data retention policies

### Security
- IP addresses are hashed for privacy
- Session tokens are securely generated
- Audit logs track all system access
- Role-based permissions enforce access control

### Monitoring
- Health check endpoint available
- Comprehensive audit logging
- Error tracking in function logs
- Analytics for system usage

### Scaling
- Convex automatically scales with usage
- Consider implementing caching for high-traffic scenarios
- Monitor query performance and optimize as needed

## Environment Variables

Required in `.env.local`:

```env
CONVEX_DEPLOYMENT=your-deployment-name
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
```

Optional:

```env
IPINFO_TOKEN=your-ipinfo-token  # For geolocation
WEBHOOK_SECRET=your-webhook-secret  # For webhook verification
```

## API Usage Examples

### Creating a QR Code

```typescript
import { api } from "../convex/_generated/api";
import { useMutation } from "convex/react";

const createQR = useMutation(api.qrCodes.create);

await createQR({
  slug: "my-product-123",
  targetUrl: "https://example.com/product/123",
  productName: "Awesome Product",
  category: "electronics",
  createdBy: userId,
});
```

### Getting Analytics

```typescript
import { api } from "../convex/_generated/api";
import { useQuery } from "convex/react";

const analytics = useQuery(api.analytics.getAnalyticsSummary, {
  qrCodeId: qrCodeId,
  startDate: Date.now() - 7 * 24 * 60 * 60 * 1000, // Last 7 days
  endDate: Date.now(),
});
```

## Troubleshooting

### Common Issues

1. **Functions not updating**
   - Restart `npx convex dev`
   - Check for syntax errors in functions

2. **Schema changes not applied**
   - Run `npx convex codegen`
   - Restart development server

3. **Authentication errors**
   - Check session validity
   - Verify user permissions

4. **Performance issues**
   - Review query indexes
   - Check for N+1 query patterns
   - Consider using aggregates

For more help, see the [Convex documentation](https://docs.convex.dev/).