import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const assesments = await prisma.assesment.findMany({});
  if (assesments.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Assesments Found" },
      { status: 404 }
    );
  return NextResponse.json({ status: "success", assesments }, { status: 200 });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { studentId, teacherId, question } = data;

    // validate all fields
    if (!studentId || !teacherId || !question) {
      return NextResponse.json(
        { status: "error", message: "Please provide all fields." },
        { status: 400 }
      );
    }

    // Check studentId and teacherId exists
    const student = await prisma.student.findUnique({
      where: { id: studentId },
    });
    const teacher = await prisma.teacher.findUnique({
      where: { id: teacherId },
    });
    if (!student) {
      return NextResponse.json(
        { status: "error", message: "Student not found" },
        { status: 404 }
      );
    }
    if (!teacher) {
      return NextResponse.json(
        { status: "error", message: "Teacher not found" },
        { status: 404 }
      );
    }

    // Create new assesment
    const assesment = await prisma.assesment.create({
      data: {
        studentId,
        teacherId,
        question,
      },
    });
    return NextResponse.json({ status: "success", assesment }, { status: 201 });
  } catch (error: any) {
    // Handling unique constraint violation error
    if (error.code === "P2002" && error.meta?.target?.includes("studentId")) {
      // Unique constraint violation on studentId
      return NextResponse.json(
        {
          status: "error",
          message: "StudentId already exists. Please choose a different one.",
        },
        { status: 400 }
      );
    } else {
      // Other errors
      return NextResponse.json(
        { status: "error", message: error.message || "Internal Server Error" },
        { status: 500 }
      );
    }
  }
}
