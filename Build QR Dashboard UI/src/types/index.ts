export type Page = 'dashboard' | 'codes' | 'analytics' | 'settings' | 'detail' | 'create';

export interface QRCode {
  id: string;
  name: string;
  slug: string;
  status: 'active' | 'disabled' | 'archived';
  totalScans: number;
  lastScan: string;
  createdAt: string;
  destination: string;
}

export interface QRCodeFormData {
  name: string;
  destination: string;
  shape: 'classic' | 'rounded' | 'dots';
  logoEnabled: boolean;
  logoSize: number;
}

export interface ChartDataPoint {
  name: string;
  scans: number;
}

export interface DeviceData {
  name: string;
  value: number;
  color: string;
}

export interface CountryData {
  country: string;
  percentage: number;
  flag: string;
  scans?: number;
}

export interface ActivityItem {
  id: number;
  action: string;
  user: string;
  code: string;
  time: string;
  icon: any;
}

export interface ShapePreset {
  id: string;
  name: string;
  description: string;
}