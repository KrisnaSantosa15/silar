import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Find alphabets by student id
    const studentId = parseInt(params.id);
    const alphabets = await prisma.alphabets.findMany({
      where: { studentId: studentId },
      include: {
        student: true,
      },
    });
    if (!alphabets) {
      return NextResponse.json(
        { status: "error", message: "Alphabets Data Not Found" },
        { status: 404 }
      );
    }

    if (alphabets.length === 0) {
      return NextResponse.json(
        { status: "error", message: "No Alphabets Data Found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ status: "success", alphabets }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
