import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn  = !!req.auth;
  const { pathname } = req.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  const isAdminPage = pathname.startsWith("/admin");

  if (isAdminPage && !isLoginPage && !isLoggedIn) {
    return Response.redirect(new URL("/admin/login", req.url));
  }
  if (isLoginPage && isLoggedIn) {
    return Response.redirect(new URL("/admin", req.url));
  }
});

export const config = { matcher: ["/admin/:path*"] };
