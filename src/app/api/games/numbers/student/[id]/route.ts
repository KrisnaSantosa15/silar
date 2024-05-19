import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Find numbers by student id
    const studentId = parseInt(params.id);
    const numbers = await prisma.numbers.findMany({
      where: { studentId: studentId },
      include: {
        student: true,
      },
    });
    if (!numbers) {
      return NextResponse.json(
        { status: "error", message: "Numbers Data Not Found" },
        { status: 200 }
      );
    }

    if (numbers.length === 0) {
      return NextResponse.json(
        { status: "error", message: "No Numbers Data Found" },
        { status: 200 }
      );
    }

    return NextResponse.json({ status: "success", numbers }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
