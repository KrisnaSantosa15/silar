import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        // Find class by name and teacherId
        const teacherId = parseInt(params.id);
        const className = params.keyword;

        const silar_class = await prisma.silar_class.findMany({
            where: {
                name: { contains: className },
                teacherId: teacherId,
            },
            include: {
                teacher: true,
            },
        });

        if (!silar_class) {
            return NextResponse.json(
                {
                    status: "error",
                    message:
                        "Class not found for the provided teacherId and className",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { status: "success", silar_class },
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
