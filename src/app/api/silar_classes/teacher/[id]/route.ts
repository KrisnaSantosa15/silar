import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        const url = new URL(req.url);
        const keyword = url?.searchParams?.get("keyword") || "";
        const limit = url?.searchParams?.get("limit") || "10";
        const skip = url?.searchParams?.get("skip") || "0";
        let silarClass = null;

        // Find silar class by teacher id
        const teacherId = parseInt(params.id);

        // if (keyword && keyword.trim() !== "") {
        silarClass = await prisma.silar_class.findMany({
            where: {
                teacherId: teacherId,
                name: { contains: keyword },
            },
            include: {
                student: true,
                teacher: true,
            },
            take: parseInt(limit),
            skip: parseInt(skip),
        });

        if (!silarClass) {
            return NextResponse.json(
                { status: "error", message: "Class Not Found" },
                { status: 200 }
            );
        }

        // if (silarClass.length === 0) {
        //     return NextResponse.json(
        //         { status: "error", message: "No Classes Found" },
        //         { status: 200 }
        //     );
        // }

        return NextResponse.json(
            { status: "success", keyword, silarClass },
            { status: 200 }
        );
        // } else {
        //     silarClass = await prisma.silar_class.findMany({
        //         where: { teacherId: teacherId },
        //         include: {
        //             student: true,
        //             teacher: true,
        //         },
        //         take: parseInt(limit),
        //         skip: parseInt(skip),
        //     });

        //     if (!silarClass) {
        //         return NextResponse.json(
        //             { status: "error", message: "Class Not Found" },
        //             { status: 200 }
        //         );
        //     }

        //     if (silarClass.length === 0) {
        //         return NextResponse.json(
        //             { status: "error", message: "No Classes Found" },
        //             { status: 200 }
        //         );
        //     }

        //     return NextResponse.json(
        //         { status: "success", silarClass },
        //         { status: 200 }
        //     );
        // }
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
