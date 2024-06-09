import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
    try {
        // Get all games data of a student
        const id = parseInt(params.id);
        const studentGameData: any = await prisma.student.findUnique({
            where: { id: id },
            include: {
                adventures: true,
                alphabets: true,
                numbers: true,
            },
        });

        if (studentGameData === null) {
            return NextResponse.json(
                { status: "error", message: "Student Data Not Found" },
                { status: 200 }
            );
        }

        // Menghitung total data dari masing-masing tabel
        const totalAlphabets = studentGameData?.alphabets?.length || 0;
        const totalNumbers = studentGameData?.numbers?.length || 0;
        const totalAdventures = studentGameData?.adventures?.length || 0;

        // Menambahkan total data ke objek studentGameData
        studentGameData.totalAlphabets = totalAlphabets || 0;
        studentGameData.totalNumbers = totalNumbers || 0;
        studentGameData.totalAdventures = totalAdventures || 0;
        studentGameData.totalPlays =
            totalAdventures + totalAlphabets + totalNumbers;

        if (!studentGameData) {
            return NextResponse.json(
                { status: "error", message: "Student Data Not Found" },
                { status: 200 }
            );
        }
        return NextResponse.json(
            { status: "success", studentGameData },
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
