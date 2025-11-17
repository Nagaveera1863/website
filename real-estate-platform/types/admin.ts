/**
 * Admin System Types
 */

export type AdminRole = 'admin' | 'builder' | 'channel_partner';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  builderId?: string; // For builder role
  permissions: string[];
  createdAt: string;
  lastLoginAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: AdminUser;
  error?: string;
}

