/**
 * Admin Authentication System
 * 
 * JWT-based authentication with role-based access control.
 */

import { AdminUser, AdminRole, LoginCredentials, AuthResponse } from '@/types/admin';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

// In-memory user store (replace with database in production)
const users: AdminUser[] = [
  {
    id: 'admin-1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    permissions: ['all'],
    createdAt: new Date().toISOString(),
  },
];

/**
 * Authenticate user
 */
export async function authenticate(credentials: LoginCredentials): Promise<AuthResponse> {
  // In production, verify password hash from database
  const user = users.find(u => u.email === credentials.email);
  
  if (!user) {
    return { success: false, error: 'Invalid credentials' };
  }

  // In production, use bcrypt to verify password
  // For now, accept any password (development only)
  
  const token = generateToken(user);
  
  return {
    success: true,
    token,
    user,
  };
}

/**
 * Generate JWT token
 */
export function generateToken(user: AdminUser): string {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

/**
 * Verify JWT token
 */
export function verifyToken(token: string): { userId: string; email: string; role: AdminRole } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };
  } catch (error) {
    return null;
  }
}

/**
 * Get user by ID
 */
export async function getUserById(userId: string): Promise<AdminUser | null> {
  return users.find(u => u.id === userId) || null;
}

/**
 * Check if user has permission
 */
export function hasPermission(user: AdminUser, permission: string): boolean {
  if (user.permissions.includes('all')) {
    return true;
  }
  return user.permissions.includes(permission);
}

/**
 * Check if user can access resource
 */
export function canAccess(user: AdminUser, resource: string, action: string): boolean {
  // Admin has full access
  if (user.role === 'admin') {
    return true;
  }

  // Builder can only access their own projects
  if (user.role === 'builder' && resource === 'project') {
    return hasPermission(user, `project.${action}`);
  }

  // Channel partner has limited access
  if (user.role === 'channel_partner') {
    return hasPermission(user, `${resource}.${action}`);
  }

  return false;
}

