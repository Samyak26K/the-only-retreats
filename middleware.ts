import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  // Only routes that need Clerk. Public pages must stay out: with development
  // keys, Clerk redirects page loads through its own domain, which responds
  // with "x-robots-tag: noindex". Any route that calls auth() or currentUser()
  // on the server must be listed here, or those calls throw.
  matcher: [
    "/admin/:path*",
    "/account/:path*",
    "/checkout/:path*",
    "/sign-in/:path*",
    "/sign-up/:path*",
  ],
};
