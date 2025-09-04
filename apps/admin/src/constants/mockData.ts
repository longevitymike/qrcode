import { QRCode, ChartDataPoint, DeviceData, CountryData, ActivityItem } from '../types';
import { BarChart3, QrCode, Activity } from 'lucide-react';

export const mockQRCodes: QRCode[] = [
  {
    id: '1',
    name: 'Product Launch Campaign',
    slug: 'product-launch-2024',
    status: 'active',
    totalScans: 8547,
    lastScan: '2 hours ago',
    createdAt: '2024-01-15',
    destination: 'https://example.com/product-launch'
  },
  {
    id: '2',
    name: 'Restaurant Menu',
    slug: 'restaurant-menu',
    status: 'active',
    totalScans: 12403,
    lastScan: '5 minutes ago',
    createdAt: '2024-01-10',
    destination: 'https://example.com/menu'
  },
  {
    id: '3',
    name: 'Contact Information',
    slug: 'contact-info',
    status: 'disabled',
    totalScans: 234,
    lastScan: '3 days ago',
    createdAt: '2024-01-08',
    destination: 'https://example.com/contact'
  },
  {
    id: '4',
    name: 'Event Check-in',
    slug: 'event-checkin',
    status: 'active',
    totalScans: 1876,
    lastScan: '1 hour ago',
    createdAt: '2024-01-20',
    destination: 'https://example.com/event'
  },
  {
    id: '5',
    name: 'Holiday Special',
    slug: 'holiday-menu',
    status: 'archived',
    totalScans: 567,
    lastScan: '1 week ago',
    createdAt: '2023-12-15',
    destination: 'https://example.com/holiday'
  }
];

export const scanData: ChartDataPoint[] = [
  { name: 'Jan 1', scans: 1200 },
  { name: 'Jan 8', scans: 1900 },
  { name: 'Jan 15', scans: 1700 },
  { name: 'Jan 22', scans: 2400 },
  { name: 'Jan 29', scans: 2100 },
  { name: 'Feb 5', scans: 2800 },
  { name: 'Feb 12', scans: 3200 },
];

export const deviceData: DeviceData[] = [
  { name: 'Mobile', value: 68, color: '#00F6E0' },
  { name: 'Desktop', value: 25, color: '#8b5cf6' },
  { name: 'Tablet', value: 7, color: '#06b6d4' },
];

export const countryData: CountryData[] = [
  { country: 'United States', percentage: 45, flag: '🇺🇸' },
  { country: 'United Kingdom', percentage: 18, flag: '🇬🇧' },
  { country: 'Canada', percentage: 12, flag: '🇨🇦' },
  { country: 'Australia', percentage: 8, flag: '🇦🇺' },
  { country: 'Germany', percentage: 7, flag: '🇩🇪' },
];

export const recentActivity: ActivityItem[] = [
  {
    id: 1,
    action: 'QR Code scanned',
    user: 'Anonymous User',
    code: 'product-launch-2024',
    time: '2 minutes ago',
    icon: QrCode,
  },
  {
    id: 2,
    action: 'New QR Code created',
    user: 'John Smith',
    code: 'holiday-menu',
    time: '15 minutes ago',
    icon: Activity,
  },
  {
    id: 3,
    action: 'QR Code updated',
    user: 'Sarah Johnson',
    code: 'contact-info',
    time: '1 hour ago',
    icon: Activity,
  },
  {
    id: 4,
    action: 'Bulk scan detected',
    user: 'System',
    code: 'event-checkin',
    time: '2 hours ago',
    icon: BarChart3,
  },
];

// Analytics data for detail view
export const analyticsData: ChartDataPoint[] = [
  { name: 'Jan 1', scans: 120 },
  { name: 'Jan 8', scans: 190 },
  { name: 'Jan 15', scans: 170 },
  { name: 'Jan 22', scans: 240 },
  { name: 'Jan 29', scans: 210 },
  { name: 'Feb 5', scans: 280 },
  { name: 'Feb 12', scans: 320 },
];

export const detailDeviceData: DeviceData[] = [
  { name: 'Mobile', value: 72, color: '#00F6E0' },
  { name: 'Desktop', value: 20, color: '#8b5cf6' },
  { name: 'Tablet', value: 8, color: '#06b6d4' },
];

export const detailCountryData: CountryData[] = [
  { country: 'United States', percentage: 52, flag: '🇺🇸', scans: 4420 },
  { country: 'United Kingdom', percentage: 18, flag: '🇬🇧', scans: 1530 },
  { country: 'Canada', percentage: 12, flag: '🇨🇦', scans: 1020 },
  { country: 'Australia', percentage: 10, flag: '🇦🇺', scans: 850 },
  { country: 'Germany', percentage: 8, flag: '🇩🇪', scans: 680 },
];