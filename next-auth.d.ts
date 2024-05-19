import NextAuth from "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            email?: string | null;
            id?: string | null;
            teacherName?: string | null;
            teacherId?: number | null;
        };
    }
}
