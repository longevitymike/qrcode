import { z } from 'zod';

export const UserRoleSchema = z.enum(['admin', 'editor', 'viewer']);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string(),
  picture: z.string().url().optional(),
  role: UserRoleSchema,
  permissions: z.array(z.string()).default([]),
  createdAt: z.date(),
  updatedAt: z.date(),
  lastLoginAt: z.date().optional(),
  isActive: z.boolean().default(true),
});

export type User = z.infer<typeof UserSchema>;

export const SessionSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  token: z.string(),
  expiresAt: z.date(),
  createdAt: z.date(),
  ipAddress: z.string().optional(),
  userAgent: z.string().optional(),
});

export type Session = z.infer<typeof SessionSchema>;

export const PermissionSchema = z.enum([
  'qr.create',
  'qr.read',
  'qr.update',
  'qr.delete',
  'qr.bulk_create',
  'analytics.read',
  'analytics.export',
  'users.read',
  'users.create',
  'users.update',
  'users.delete',
  'settings.read',
  'settings.update',
]);

export type Permission = z.infer<typeof PermissionSchema>;

export const RolePermissionsMap: Record<UserRole, Permission[]> = {
  admin: [
    'qr.create',
    'qr.read',
    'qr.update',
    'qr.delete',
    'qr.bulk_create',
    'analytics.read',
    'analytics.export',
    'users.read',
    'users.create',
    'users.update',
    'users.delete',
    'settings.read',
    'settings.update',
  ],
  editor: [
    'qr.create',
    'qr.read',
    'qr.update',
    'qr.delete',
    'qr.bulk_create',
    'analytics.read',
    'analytics.export',
  ],
  viewer: ['qr.read', 'analytics.read'],
};