import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { generateRandomCode } from "./generateClassCode/route";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    const silarClass = await prisma.silar_class.findMany({});
    if (silarClass.length === 0)
        return NextResponse.json(
            { status: "error", message: "No Class Found" },
            { status: 200 }
        );
    return NextResponse.json(
        { status: "success", silarClass },
        { status: 200 }
    );
}

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const { name, teacherId, bgColor } = data;

        if (!name) {
            return NextResponse.json(
                { status: "error", message: "Name is required" },
                { status: 400 }
            );
        }

        if (!teacherId) {
            return NextResponse.json(
                { status: "error", message: "Teacher ID is required" },
                { status: 400 }
            );
        }

        let classCode = generateRandomCode(6);

        // check if class code already exists
        const existingClass = await prisma.silar_class.findFirst({
            where: { classCode },
        });

        if (existingClass) {
            classCode = generateRandomCode(6);
        }

        const silar_class = await prisma.silar_class.create({
            data: {
                name,
                classCode,
                bgColor,
                teacherId: parseInt(teacherId),
            },
        });
        return NextResponse.json(
            { status: "success", silar_class },
            { status: 201 }
        );
    } catch (error: any) {
        // Other errors
        return NextResponse.json(
            {
                status: "error",
                message: error.message || "Internal Server Error",
            },
            { status: 500 }
        );
    }
}
