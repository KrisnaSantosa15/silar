import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    const assesments = await prisma.assesment.findMany({});
    if (assesments.length === 0)
        return NextResponse.json(
            { status: "error", message: "No Assesments Found" },
            { status: 200 }
        );
    return NextResponse.json(
        { status: "success", assesments },
        { status: 200 }
    );
}

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const {
            studentId,
            classCode,
            clarity,
            fluency,
            comprehension,
            type,
            learned,
        } = data;

        // validate all fields
        if (
            !studentId ||
            !classCode ||
            !clarity ||
            !fluency ||
            !comprehension ||
            !type
        ) {
            return NextResponse.json(
                { status: "error", message: "Please provide all fields." },
                { status: 400 }
            );
        }

        // Check studentId and teacherId exists
        const student = await prisma.student.findUnique({
            where: { id: studentId },
        });
        const silarClass = await prisma.silar_class.findUnique({
            where: { classCode: classCode },
        });
        if (!student) {
            return NextResponse.json(
                { status: "error", message: "Student not found" },
                { status: 200 }
            );
        }
        if (!silarClass) {
            return NextResponse.json(
                { status: "error", message: "Class not found" },
                { status: 200 }
            );
        }

        // Create new assesment
        const assesment = await prisma.assesment.create({
            data: {
                studentId,
                classCode,
                clarity,
                fluency,
                comprehension,
                type,
                learned,
            },
        });
        return NextResponse.json(
            { status: "success", assesment },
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
