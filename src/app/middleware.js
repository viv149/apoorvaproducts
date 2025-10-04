// middleware.js or middleware.ts (depending on the project setup)
import { NextResponse } from 'next/server';
import { getCookies } from 'cookies-next';

export function middleware(req) {
  // Get cookies from the request
  const cookies = getCookies(req);

  // Retrieve the token from the cookies
  const token = cookies.token;

  // console.log('Middleware is running. Token:', token); // Debugging log

  // If the token is not present, redirect the user to the login page
  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Otherwise, allow the request to proceed
  return NextResponse.next();
}

export const config = {
  // Define the routes to which this middleware should apply
  matcher: ['/dashboard*', '/wishlist', '/shop-cart', '/checkout'],
};
