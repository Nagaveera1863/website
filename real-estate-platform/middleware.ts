/**
 * Next.js Middleware
 * 
 * Protects admin routes with authentication.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

export function middleware(request: NextRequest) {
  // Only protect /admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const token = request.cookies.get('admin_token')?.value;

    if (!token) {
      // Redirect to login if no token
      if (!request.nextUrl.pathname.startsWith('/admin/login')) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }
    } else {
      // Verify token
      const decoded = verifyToken(token);
      if (!decoded) {
        // Invalid token, redirect to login
        if (!request.nextUrl.pathname.startsWith('/admin/login')) {
          return NextResponse.redirect(new URL('/admin/login', request.url));
        }
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};

