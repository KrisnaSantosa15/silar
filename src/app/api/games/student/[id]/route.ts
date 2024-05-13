import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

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
        { status: 404 }
      );
    }
    return NextResponse.json(
      { status: "success", studentGameData },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
