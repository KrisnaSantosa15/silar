import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const studentId = params.studentId;
    const studentIdInt = parseInt(studentId);
    const url = new URL(req.url);
    const limit = url?.searchParams?.get("limit") || "10";
    const skip = url?.searchParams?.get("skip") || "0";
    const assesment = await prisma.assesment.findMany({
      where: {
        type: "ADVENTURE",
        studentId: studentIdInt,
      },
      include: {
        student: true,
      },
      take: parseInt(limit),
      skip: parseInt(skip),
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
