import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Extract classCode and studentId from params
    const [id] = params.id.split("/student/");
    const studentId = params.studentId;
    // Convert studentId to integer
    const studentIdInt = parseInt(studentId);
    // Find student by id and studentId
    const assesment = await prisma.assesment.findMany({
      where: {
        type: "ADVENTURE",
        studentId: studentIdInt,
      },
      include: {
        student: true,
      },
    });

    if (!assesment) {
      return NextResponse.json(
        {
          status: "error",
          message: "Data not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ status: "success", assesment }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function POST(req: any, { params }: any) {
  try {
    const studentId = parseInt(params.studentId);
    const classCode = params.id;
    const type = "ADVENTURE";
    const data = await req.json();

    const { clarity, comprehension, fluency } = data;

    if (!clarity || !comprehension || !fluency) {
      return NextResponse.json(
        {
          status: "error",
          message:
            "Please provide all fields: clarity, comprehension and fluency",
        },
        { status: 400 }
      );
    }

    const assesment = await prisma.assesment.create({
      data: {
        clarity,
        comprehension,
        fluency,
        type,
        studentId,
        classCode,
      },
    });
    return NextResponse.json({ status: "success", assesment }, { status: 201 });
  } catch (error: any) {
    // Other errors
    return NextResponse.json(
      {
        status: "error",
        message: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
