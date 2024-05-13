import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Find adventures by student id
    const studentId = parseInt(params.id);
    const adventures = await prisma.adventures.findMany({
      where: { studentId: studentId },
      include: {
        student: true,
      },
    });
    if (!adventures) {
      return NextResponse.json(
        { status: "error", message: "Adventures Data Not Found" },
        { status: 404 }
      );
    }

    if (adventures.length === 0) {
      return NextResponse.json(
        { status: "error", message: "No Adventures Data Found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { status: "success", adventures },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
