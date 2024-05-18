import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        // Extract classCode and studentId from params
        const [id] = params.id.split("/student/");
        const studentId = params.studentId;
        // Convert studentId to integer
        const studentIdInt = parseInt(studentId);

        // Find student by id and studentId
        const student = await prisma.student.findFirst({
            where: {
                id: studentIdInt,
                silar_class: {
                    classCode: id,
                },
            },
            include: {
                silar_class: true,
                alphabets: true,
                numbers: true,
                adventures: true,
                assesment: true,
            },
        });

        // if (!student) {
        //     return NextResponse.json(
        //         {
        //             status: "error",
        //             message:
        //                 "Student not found for the provided classCode and studentId",
        //         },
        //         { status: 200 }
        //     );
        // }

        return NextResponse.json(
            { status: "success", student },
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
