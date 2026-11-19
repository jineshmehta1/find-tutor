import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// Extend next-auth types
declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "TEACHER" | "STUDENT" | "INSTITUTE";
    isApproved?: boolean;
  }
  interface Session {
    user: User;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "ADMIN" | "TEACHER" | "STUDENT" | "INSTITUTE";
    isApproved?: boolean;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        role: { label: "Role", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const rawEmail = credentials.email.trim().toLowerCase();
        const selectedRole = credentials.role as "ADMIN" | "TEACHER" | "STUDENT" | "INSTITUTE" | undefined;

        // Check for legacy admin login (environment variables)
        if (
          process.env.ADMIN_EMAIL &&
          rawEmail === process.env.ADMIN_EMAIL.trim().toLowerCase() &&
          credentials.password === process.env.ADMIN_PASSWORD
        ) {
          if (selectedRole && selectedRole !== "ADMIN") {
            return null;
          }
          return {
            id: "admin-legacy",
            name: "Admin",
            email: credentials.email,
            role: "ADMIN" as const,
            isApproved: true,
          };
        }

        // Database user lookup (case-insensitive & trimmed email match)
        const user = await prisma.user.findFirst({
          where: {
            email: {
              equals: rawEmail,
              mode: "insensitive",
            },
          },
          include: {
            teacher: true,
            student: true,
            institute: true,
          },
        });

        if (!user) {
          return null;
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValidPassword) {
          return null;
        }

        // Check approval status for teachers and institutes
        let isApproved = true;
        if (user.role === "TEACHER") {
          isApproved = user.teacher?.isApproved ?? false;
        } else if (user.role === "INSTITUTE") {
          isApproved = user.institute?.isApproved ?? false;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          isApproved,
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        // For Google login, we only allow existing users to sign in
        // On the signup page, we use it for verification only, but NextAuth logs them in.
        // That's fine, the signup page will detect the session.
        return true;
      }
      return true;
    },
    async jwt({ token, user, account }) {
      // Direct login (Credentials)
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.isApproved = user.isApproved;
      } 
      // OAuth Login (Google) - Fetch user details from DB
      else if (token.email && (account?.provider === "google" || !token.role)) {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email },
          include: { teacher: true, student: true, institute: true }
        });

        if (dbUser) {
          token.id = dbUser.id;
          token.role = dbUser.role;
          if (dbUser.role === "TEACHER") {
            token.isApproved = dbUser.teacher?.isApproved ?? false;
          } else if (dbUser.role === "INSTITUTE") {
            token.isApproved = dbUser.institute?.isApproved ?? false;
          } else {
            token.isApproved = true;
          }
        } else {
          // If user doesn't exist in DB, token.role stays undefined
          // This will trigger middleware redirect to /login
          // Or we can let it be so the signup page can still see the session
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as any;
        session.user.isApproved = token.isApproved as boolean;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};