import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        const classCode = params.id;
        const url = new URL(req.url);
        const limit = url?.searchParams?.get("limit") || "10";
        const skip = url?.searchParams?.get("skip") || "0";
        const scores = await prisma.$queryRaw`
        SELECT 
            sc.classCode,
            sc.name AS className,
            AVG(a.fluency) AS avgFluency,
            AVG(a.clarity) AS avgClarity,
            AVG(a.comprehension) AS avgComprehension,
            (AVG(a.fluency) + AVG(a.clarity) + AVG(a.comprehension)) / 3 AS avgScore
        FROM 
            silar_class sc
        JOIN 
            assesment a ON sc.classCode = a.classCode
        WHERE 
            sc.classCode = ${classCode}
        GROUP BY 
            sc.classCode, sc.name;
        `;

        const assesment = await prisma.assesment.findMany({
            where: {
                classCode,
            },
            include: {
                student: true,
            },
            take: parseInt(limit),
            skip: parseInt(skip),
        });

        const count = await prisma.assesment.count({
            where: {
                classCode,
            },
        });

        if (!assesment) {
            return NextResponse.json(
                {
                    status: "error",
                    message: "Data not found",
                },
                { status: 200 }
            );
        }

        return NextResponse.json(
            { status: "success", count, scores, assesment },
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
