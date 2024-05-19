import type { NextAuthOptions, User as NextAuthUser } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import type { JWT } from "next-auth/jwt";
import type { Session } from "next-auth";

const prisma = new PrismaClient();

interface CustomUser extends NextAuthUser {
  teacherName?: string | null;
  teacherId?: string;
}

interface CustomJWT extends JWT {
  id?: string;
  email?: string;
  teacherName?: string | null;
  teacherId?: string;
}

interface CustomSession extends Session {
  user: {
    id?: string;
    email?: string;
    teacherName?: string | null;
    teacherId?: number | null | undefined; // Update the type of teacherId
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "krisna@gmail.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req): Promise<CustomUser | null> {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findFirst({
          where: {
            email: credentials.email,
          },
          include: {
            teacher: true, // Include the teacher relation
          },
        });

        if (!user) return null;
        const decode = await bcrypt.compare(
          credentials.password,
          user.password || ""
        );

        if (!decode) return null;

        return {
          id: user.id.toString(),
          email: user.email,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          teacherName: user.teacher?.name || null, // Add teacher name if exists
          teacherId: user.teacher?.id, // Add teacher id if exists
        } as CustomUser; // Explicitly type the returned object
      },
    }),
    // Google OAuth Provider
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      const customUser = user as CustomUser; // Cast user to CustomUser

      // Check if the user already exists in the database
      const existingUser = await prisma.user.findFirst({
        where: { email: { equals: customUser.email ?? "" } },
        include: {
          teacher: true,
        },
      });

      if (!existingUser) {
        // If user does not exist, create a new user record
        const newUser = await prisma.user.create({
          data: {
            email: customUser.email ?? "", // Provide a default value for email
            isGoogle: true,
            teacher: {
              create: {
                name: customUser.name ?? "", // Assuming the teacher's name is the same as the user's name
              },
            },
          },
          include: {
            teacher: true,
          },
        });

        customUser.teacherId = newUser.teacher?.id?.toString() ?? undefined;
        customUser.teacherName = newUser.teacher?.name;
      } else {
        // Manually assign the teacher name and id to the user object if the user already exists
        customUser.teacherName = existingUser.teacher?.name;
        customUser.teacherId =
          existingUser.teacher?.id?.toString() ?? undefined;
      }

      return true;
    },
    async jwt(params) {
      const { token, user } = params;
      if (user) {
        const customUser = user as CustomUser; // Update the type of user to CustomUser
        (token as CustomJWT).id = customUser.id;
        (token as CustomJWT).email = customUser.email ?? undefined;
        (token as CustomJWT).teacherName = customUser.teacherName; // Add teacher's name to token
        (token as CustomJWT).teacherId = customUser.teacherId; // Add teacher's id to token
      }
      return token as CustomJWT;
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          id: (token as CustomJWT).id,
          email: (token as CustomJWT).email,
          teacherName: (token as CustomJWT).teacherName, // Include teacher's name in the session
          teacherId: (token as CustomJWT).teacherId, // Include teacher's id in the session
        },
      } as CustomSession;
    },
  },
  session: {
    strategy: "jwt",
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    maxAge: 60 * 60 * 24 * 30,
  },
};
