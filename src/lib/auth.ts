import type { NextAuthOptions, User as NextAuthUser } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import type { JWT } from "next-auth/jwt";
import type { Session } from "next-auth";

const prisma = new PrismaClient();

interface CustomUser extends NextAuthUser {
    teacherName?: any | null;
    teacherId?: any;
    isGoogle?: boolean; // Add isGoogle to CustomUser
}

interface CustomJWT extends JWT {
    id?: any;
    email?: any;
    teacherName?: any | null;
    teacherId?: any;
}

interface CustomSession extends Session {
    user: {
        id?: any;
        email?: any;
        teacherName?: string | null;
        teacherId?: number | null | undefined;
    };
}

export const authOptions: NextAuthOptions = {
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials, req): Promise<CustomUser | null> {
                if (!credentials?.email || !credentials?.password) return null;

                const user = await prisma.user.findFirst({
                    where: {
                        email: credentials.email,
                    },
                    include: {
                        teacher: true,
                    },
                });

                if (!user) return null;

                if (user.isGoogle) {
                    // Disallow credential login if isGoogle is true
                    throw new Error("Please use Google sign-in.");
                }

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
                    teacherName: user.teacher?.name || null,
                    teacherId: user.teacher?.id,
                } as CustomUser;
            },
        }),
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            const customUser = user as CustomUser;

            const existingUser = await prisma.user.findFirst({
                where: { email: { equals: customUser.email ?? "" } },
                include: {
                    teacher: true,
                },
            });

            if (
                existingUser &&
                existingUser.isGoogle &&
                account?.provider !== "google"
            ) {
                // Disallow Google login if isGoogle is false
                throw new Error("Please use credentials to sign in.");
            }

            // console.log("Existing User: ", existingUser);
            if (!existingUser) {
                const newUser = await prisma.user.create({
                    data: {
                        email: customUser.email ?? "",
                        isGoogle: true,
                        teacher: {
                            create: {
                                name: customUser.name ?? "",
                            },
                        },
                    },
                    include: {
                        teacher: true,
                    },
                });

                customUser.teacherId =
                    newUser.teacher?.id?.toString() ?? undefined;
                customUser.teacherName = newUser.teacher?.name;
            } else {
                customUser.teacherName = existingUser.teacher?.name;
                customUser.teacherId =
                    existingUser.teacher?.id?.toString() ?? undefined;
            }

            return true;
        },
        async jwt(params) {
            const { token, user } = params;
            // console.log(token);
            if (user) {
                const customUser = user as CustomUser;
                (token as CustomJWT).id = customUser.id;
                (token as CustomJWT).email = customUser.email ?? undefined;
                (token as CustomJWT).teacherName = customUser.teacherName;
                (token as CustomJWT).teacherId = customUser.teacherId;
            }
            return token as CustomJWT;
        },
        async session({ session, token }) {
            // console.log(token);
            return {
                ...session,
                user: {
                    id: (token as CustomJWT).id,
                    email: (token as CustomJWT).email,
                    teacherName: (token as CustomJWT).teacherName,
                    teacherId: (token as CustomJWT).teacherId,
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
    pages: {
        signIn: "/login",
    },
};
