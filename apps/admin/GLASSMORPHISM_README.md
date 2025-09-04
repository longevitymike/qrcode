# Glassmorphism QR Code Dashboard

A complete glassmorphism-themed dashboard for the QR code generator app with black and cyan color scheme.

## Features

### 🎨 **Glassmorphism Design**
- Semi-transparent cards with backdrop blur effects
- Cyan accent colors (#00FFFF, #00E5FF, #00B8D4)
- Dark background with subtle gradients
- Smooth hover animations and glowing effects

### 📱 **Responsive Navigation**
- Collapsible sidebar with glassmorphism effects
- Mobile-friendly navigation with sheet overlay
- Quick action shortcuts
- User profile section

### 📊 **Dashboard Pages**

#### **Main Dashboard**
- KPI cards with animated counters
- Interactive charts (Recharts integration)
- Activity feed with real-time updates
- Top performing QR codes section

#### **QR Code Management**
- Searchable and filterable table
- Detailed QR code modals
- Status indicators and analytics
- Bulk actions support

#### **Analytics Page**
- Comprehensive metrics dashboard
- Geographic distribution charts
- Device usage breakdown
- Performance analysis tabs

#### **QR Code Generator**
- Multi-type QR code creation (URL, Text, Email, Phone, WiFi, Location)
- Advanced styling options
- Color and shape presets
- Logo integration support
- Real-time preview

#### **Settings Page**
- Profile management
- Notification preferences
- Security settings
- Theme customization
- API key management

## 🚀 Getting Started

### Installation
```bash
cd /Users/magicmike/qrcode/apps/admin
npm install
npm run dev
```

### Environment Setup
- Convex URL: `https://doting-sandpiper-125.convex.cloud`
- Dark mode enabled by default
- Responsive design for all screen sizes

## 🎨 Design System

### Colors
```css
--primary: #00FFFF (Cyan)
--secondary: #00E5FF (Light Cyan)  
--accent: #00B8D4 (Dark Cyan)
--background: Dark slate with gradients
```

### Glass Effects
```css
.glass-card {
  background: rgba(13, 19, 33, 0.4);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.37);
}
```

### Animations
- Smooth transitions on hover
- Glowing effects for active elements
- Pulsing background gradients
- Loading spinners with cyan accents

## 📁 Component Structure

```
src/components/
├── GlassLayout.tsx          # Main layout wrapper
├── GlassNavigation.tsx      # Sidebar navigation
├── DashboardGlass.tsx       # Dashboard overview
├── QRCodesGlass.tsx         # QR code management
├── AnalyticsGlass.tsx       # Analytics dashboard
├── QRGeneratorGlass.tsx     # QR code generator
├── SettingsGlass.tsx        # Settings page
├── LoadingSpinner.tsx       # Loading component
└── charts/
    ├── ScansChart.tsx       # Line chart component
    └── DeviceChart.tsx      # Pie chart component
```

## 🔧 Customization

### Theme Colors
Update colors in `src/app/globals.css`:
```css
:root {
  --primary: 180 100% 50%;        /* Cyan */
  --secondary: 180 100% 65%;      /* Light Cyan */
  --accent: 180 100% 40%;         /* Dark Cyan */
}
```

### Glass Effects
Modify glassmorphism utilities in `globals.css`:
```css
.glass-card {
  background: rgba(13, 19, 33, 0.4);
  backdrop-filter: blur(16px);
  /* Customize blur and opacity */
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px - Collapsible navigation
- **Tablet**: 768px - 1024px - Adapted layouts
- **Desktop**: > 1024px - Full sidebar navigation

## 🔗 Integration

### Convex Database
- Connected to `https://doting-sandpiper-125.convex.cloud`
- Mock data provided for demonstration
- Ready for real data integration

### shadcn/ui Components
- All components are pre-installed
- Custom styling applied for glassmorphism theme
- Consistent design system across all elements

## 🎯 Key Features

✅ **Complete glassmorphism theming**  
✅ **Black/dark background with cyan accents**  
✅ **Fully responsive design**  
✅ **5 main dashboard pages**  
✅ **Interactive charts and analytics**  
✅ **QR code generator with multiple types**  
✅ **Settings management**  
✅ **Convex integration ready**  
✅ **Modern animations and effects**  

## 🚀 Production Ready

The dashboard is production-ready with:
- TypeScript for type safety
- Responsive design for all devices
- Optimized performance
- Accessible components
- Clean code structure
- Modern React patterns

## 📄 License

Built for YP QR Code Generator - Private use.