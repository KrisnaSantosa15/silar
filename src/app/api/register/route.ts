import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const { email, name, password } = await req.json();
        if (!email || !password || !name) {
            return NextResponse.json(
                {
                    status: "error",
                    message: "Email, Name and Password  are required",
                },
                { status: 400 }
            );
        }

        const existedUser = await prisma.user.findFirst({
            where: {
                email,
            },
        });

        if (existedUser) {
            return NextResponse.json(
                { status: "error", message: "User already exists" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            },
        });

        const teacher = await prisma.teacher.create({
            data: {
                name,
                userId: user.id,
            },
            select: {
                user: true,
            },
        });

        return NextResponse.json(
            {
                status: "success",
                message: "User Created Successfully",
                teacher,
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Error:", error);
        return NextResponse.json(
            {
                status: "error",
                message: error.message || "Internal Server Error",
            },
            { status: 500 }
        );
    }
}
