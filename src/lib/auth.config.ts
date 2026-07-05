import type { NextAuthConfig } from "next-auth";

// This config is used by the middleware (Edge runtime) - NO Prisma/bcrypt here
export const authConfig: NextAuthConfig = {
  pages: { signIn: "/admin/login" },
  session: { strategy: "jwt" },
  providers: [], // providers added in auth.ts (Node runtime only)
  callbacks: {
    authorized({ auth }) {
      return !!auth;
    },
  },
};
