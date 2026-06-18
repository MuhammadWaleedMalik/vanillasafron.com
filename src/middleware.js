import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const authCookie = request.cookies.get('auth');

  const isProtectedPath = pathname.startsWith('/services') || pathname.startsWith('/checkout') || pathname.startsWith('/admin');

  if (isProtectedPath) {
    if (!authCookie || !authCookie.value) {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    try {
      const token = authCookie.value;
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const decoded = JSON.parse(jsonPayload);

      // Admin path restrictions
      if (pathname.startsWith('/admin')) {
        if (decoded.role !== 'admin') {
          const homeUrl = new URL('/', request.url);
          return NextResponse.redirect(homeUrl);
        }
      }

      // Admins should not access user pages
      if (pathname.startsWith('/checkout') || pathname.startsWith('/services')) {
        if (decoded.role === 'admin') {
          const adminDashboardUrl = new URL('/admin/dashboard', request.url);
          return NextResponse.redirect(adminDashboardUrl);
        }
      }
    } catch (err) {
      const loginUrl = new URL('/login', request.url);
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete('auth');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/services/:path*', '/checkout/:path*', '/admin/:path*'],
};
