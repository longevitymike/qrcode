// Type definitions for the Convex database
import { Doc, Id } from "./_generated/dataModel";

// User types
export type User = Doc<"users">;
export type UserId = Id<"users">;

// QR Code types
export type QRCode = Doc<"qrCodes">;
export type QRCodeId = Id<"qrCodes">;

// Analytics types
export type ScanEvent = Doc<"scanEvents">;
export type ScanEventId = Id<"scanEvents">;

export type AnalyticsAggregate = Doc<"analyticsAggregates">;
export type AnalyticsAggregateId = Id<"analyticsAggregates">;

// Session types
export type Session = Doc<"sessions">;
export type SessionId = Id<"sessions">;

// Audit log types
export type AuditLog = Doc<"auditLogs">;
export type AuditLogId = Id<"auditLogs">;

// Extended types with relationships
export interface QRCodeWithUser extends QRCode {
  creator?: User;
}

export interface ScanEventWithQRCode extends ScanEvent {
  qrCode?: QRCode;
}

export interface AuditLogWithUser extends AuditLog {
  user?: Pick<User, "name" | "email" | "picture">;
}

// Analytics summary types
export interface AnalyticsSummary {
  totalScans: number;
  uniqueScans: number;
  deviceBreakdown: {
    mobile: number;
    tablet: number;
    desktop: number;
    unknown: number;
  };
  topCountries: Array<{ country: string; count: number }>;
  topCities: Array<{ city: string; count: number }>;
  hourlyDistribution: number[];
  dateRange: {
    startDate?: number;
    endDate?: number;
  };
}

// Role and permission types
export type UserRole = "admin" | "editor" | "viewer";

export const PERMISSIONS = {
  // QR Code permissions
  QR_CREATE: "qr:create",
  QR_READ: "qr:read",
  QR_UPDATE: "qr:update",
  QR_DELETE: "qr:delete",
  
  // User management permissions
  USER_CREATE: "user:create",
  USER_READ: "user:read",
  USER_UPDATE: "user:update",
  USER_DELETE: "user:delete",
  
  // Analytics permissions
  ANALYTICS_READ: "analytics:read",
  ANALYTICS_EXPORT: "analytics:export",
  
  // Admin permissions
  AUDIT_LOGS_READ: "audit:read",
  SYSTEM_CONFIG: "system:config",
} as const;

export type Permission = typeof PERMISSIONS[keyof typeof PERMISSIONS];

// Device and location types
export type DeviceType = "mobile" | "tablet" | "desktop" | "unknown";

export interface DeviceInfo {
  type: DeviceType;
  os?: string;
  browser?: string;
}

export interface LocationInfo {
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
}

// QR Code style types
export type QRStylePreset = "classic" | "rounded" | "dots" | "custom";
export type QRErrorCorrectionLevel = "L" | "M" | "Q" | "H";

// Filter types
export interface QRCodeFilters {
  createdBy?: UserId;
  category?: string;
  isActive?: boolean;
  tags?: string[];
  dateRange?: {
    start: number;
    end: number;
  };
}

export interface AnalyticsFilters {
  qrCodeIds?: QRCodeId[];
  startDate: number;
  endDate: number;
  deviceTypes?: DeviceType[];
  countries?: string[];
}

// Pagination types
export interface PaginationOptions {
  limit?: number;
  cursor?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  nextCursor?: string;
  hasMore: boolean;
  total?: number;
}