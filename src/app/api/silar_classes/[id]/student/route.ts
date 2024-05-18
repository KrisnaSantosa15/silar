import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const classCode = params.id;
    // get all students in a class
    const students = await prisma.student.findMany({
      where: { classCode },
    });
    if (students.length === 0) {
      return NextResponse.json(
        { status: "error", message: "No Students Found" },
        { status: 200 }
      );
    }
    return NextResponse.json({ status: "success", students }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
