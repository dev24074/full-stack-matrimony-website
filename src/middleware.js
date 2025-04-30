import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('token')?.value;

  // Redirect to login if no token is found
  if (!token) {
    console.error('No token found in cookies. Redirecting to login.');
    if (pathname.startsWith('/admin')) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('redirect', pathname); // Add redirect query param
      return NextResponse.redirect(loginUrl); // Redirect to login
    }
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'defaultsecret');
    console.log('Token verified successfully:', decoded);
    const response = NextResponse.next();
    response.headers.set('x-user-id', decoded.id);
    response.headers.set('x-user-email', decoded.email);
    response.headers.set('x-user-role', decoded.role);
    return response;
  } catch (err) {
    console.error('JWT verification failed:', err.message);
    if (pathname.startsWith('/admin')) {
      const loginUrl = new URL('/Admin', req.url);
      loginUrl.searchParams.set('error', 'invalid_token'); 
      return NextResponse.redirect(loginUrl); 
    }
  }

  return NextResponse.next(); 
}

export const config = {
  matcher: ['/Admin/Dashboard/:path*', '/Admin/:path*'], 
};
