import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function PUT(req: any, { params }: any) {
    try {
        const id = parseInt(params.id);
        const student = await prisma.student.findUnique({
            where: { id },
        });

        if (!student) {
            return NextResponse.json(
                { status: "error", message: "Student Not Found" },
                { status: 200 }
            );
        }

        const updatedStudent = await prisma.student.update({
            where: { id },
            data: {
                classCode: null,
            },
        });

        return NextResponse.json(
            {
                status: "success",
                message: "Student unlinked Successfully",
                updatedStudent,
            },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            {
                status: "error",
                message: error.message || "Internal Server Error",
            },
            { status: 500 }
        );
    }
}
