# YP QR Code Generator

A modular, scalable QR code generator for SKU products with dynamic redirects, analytics, and mobile-optimized tracking.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run development servers
pnpm dev

# Build all packages
pnpm build
```

## 📁 Project Structure

```
qr-generator/
├── apps/
│   ├── admin/          # Next.js admin dashboard
│   ├── edge-redirect/  # Cloudflare Worker for redirects
│   └── queue-consumer/ # Queue processing worker
├── packages/
│   ├── api/           # tRPC API definitions
│   ├── auth/          # Authentication logic
│   ├── db/            # Database schema & migrations
│   ├── qrgen/         # QR generation logic
│   ├── shared/        # Shared utilities & types
│   └── ui/            # Shared UI components
└── infrastructure/    # Terraform/deployment configs
```

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS, shadcn/ui
- **Backend:** Cloudflare Workers, Neon PostgreSQL, Drizzle ORM
- **QR Generation:** qrcode library with custom styling
- **Authentication:** NextAuth with OIDC
- **Analytics:** Real-time tracking with Cloudflare Queues
- **Development:** PNPM workspaces, Turbo, TypeScript

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://...

# Cloudflare
CLOUDFLARE_ACCOUNT_ID=...
CLOUDFLARE_API_TOKEN=...

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

## 📊 Features

- ✅ Dynamic QR code generation with multiple styles
- ✅ SKU product integration
- ✅ Real-time scan analytics
- ✅ Geographic tracking
- ✅ Device detection
- ✅ URL management and redirects
- ✅ Print-ready exports (SVG/PNG)
- ✅ Mobile-optimized admin interface
- ✅ Role-based access control

## 🧪 Development

```bash
# Run tests
pnpm test

# Lint code
pnpm lint

# Type check
pnpm type-check

# Database migrations
pnpm db:migrate

# Start Cloudflare Worker locally
cd apps/edge-redirect && pnpm dev
```

## 📝 License

Private - YP Internal Use Only