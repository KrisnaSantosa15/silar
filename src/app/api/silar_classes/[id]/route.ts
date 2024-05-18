import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        const url = new URL(req.url);
        const name = url?.searchParams?.get("name") || "";
        const limit = url?.searchParams?.get("limit") || "10";
        const skip = url?.searchParams?.get("skip") || "0";
        const classCode = params.id;

        // if (name && name.trim() !== "") {
        const data = await prisma.silar_class.findUnique({
            where: { classCode: classCode },
            include: {
                student: {
                    where: {
                        name: { contains: name },
                    },
                    select: {
                        id: true,
                        name: true,
                        classCode: true,
                        _count: true,
                    },
                    take: parseInt(limit),
                    skip: parseInt(skip),
                },
                teacher: true,
            },
        });
        // const data = await prisma.student.findMany({
        //     where: {
        // name: { contains: name },
        //         classCode: classCode,
        //     },
        //     include: {
        //         silar_class: true,
        //     },
        // take: parseInt(limit),
        // skip: parseInt(skip),
        // });

        if (!data) {
            return NextResponse.json(
                { status: "error", message: "Student Not Found" },
                { status: 404 }
            );
        }

        // if (data.length === 0) {
        //     return NextResponse.json(
        //         { status: "error", message: "No Students Found" },
        //         { status: 404 }
        //     );
        // }

        return NextResponse.json(
            { status: "success", name, data },
            { status: 200 }
        );
        // } else {
        //     const data = await prisma.silar_class.findUnique({
        //         where: { classCode: classCode },
        //         include: {
        //             student: true,
        //             teacher: true,
        //         },
        //     });
        //     if (!data) {
        //         return NextResponse.json(
        //             { status: "error", message: "Class Not Found" },
        //             { status: 404 }
        //         );
        //     }
        //     return NextResponse.json(
        //         { status: "success", data },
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

export async function PUT(req: any, { params }: any) {
    try {
        const classCodeUpdate = params.id;
        const silarClass = await prisma.silar_class.findUnique({
            where: { classCode: classCodeUpdate },
        });

        if (!silarClass) {
            return NextResponse.json(
                { status: "error", message: "Class Not Found" },
                { status: 404 }
            );
        }

        const data = await req.json();
        const { name, teacherId, bgColor } = data;

        const updatedClass = await prisma.silar_class.update({
            where: { classCode: classCodeUpdate },
            data: {
                name,
                bgColor,
                teacherId,
            },
        });

        return NextResponse.json(
            {
                status: "success",
                message: "Class Updated Successfully",
                updatedClass,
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

export async function DELETE(req: any, { params }: any) {
    try {
        const classCode = params.id;

        const studentExist = await prisma.silar_class.findUnique({
            where: { classCode: classCode },
        });

        if (!studentExist) {
            return NextResponse.json(
                { status: "error", message: "Class Not Found" },
                { status: 404 }
            );
        }

        const silar_class = await prisma.silar_class.delete({
            where: { classCode: classCode },
        });
        return NextResponse.json(
            {
                status: "success",
                message: "Class Deleted Successfully",
                silar_class,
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
