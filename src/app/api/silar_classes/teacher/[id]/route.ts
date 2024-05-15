import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        // Find silar class by teacher id
        const teacherId = parseInt(params.id);
        const silarClass = await prisma.silar_class.findMany({
            where: { teacherId: teacherId },
            include: {
                student: true,
                teacher: true,
            },
        });

        if (!silarClass) {
            return NextResponse.json(
                { status: "error", message: "Class Not Found" },
                { status: 404 }
            );
        }

        if (silarClass.length === 0) {
            return NextResponse.json(
                { status: "error", message: "No Classes Found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { status: "success", silarClass },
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
