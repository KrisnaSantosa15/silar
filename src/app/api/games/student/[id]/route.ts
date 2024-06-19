import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Define a type that extends the student data with the additional properties
type ExtendedStudentData = {
    id: number;
    adventures: any[];
    alphabets: any[];
    numbers: any[];
    totalAlphabets: number;
    totalNumbers: number;
    totalAdventures: number;
    totalPlays: number;
};

export async function GET(req: any, { params }: any) {
    try {
        // Get all games data of a student
        const id = parseInt(params.id);
        const studentGameData = await prisma.student.findUnique({
            where: { id: id },
            include: {
                adventures: true,
                alphabets: true,
                numbers: true,
            },
        });

        if (!studentGameData) {
            return NextResponse.json(
                { status: "error", message: "Student Data Not Found" },
                { status: 200 }
            );
        }

        // Create a new object to hold the modified data and cast it to the extended type
        const extendedStudentGameData: ExtendedStudentData = {
            ...studentGameData,
            totalAlphabets: studentGameData.alphabets?.length || 0,
            totalNumbers: studentGameData.numbers?.length || 0,
            totalAdventures: studentGameData.adventures?.length || 0,
            totalPlays: 0, // Initializing with default value
        };

        extendedStudentGameData.totalPlays =
            extendedStudentGameData.totalAdventures +
            extendedStudentGameData.totalAlphabets +
            extendedStudentGameData.totalNumbers;

        return NextResponse.json(
            { status: "success", studentGameData: extendedStudentGameData },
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
