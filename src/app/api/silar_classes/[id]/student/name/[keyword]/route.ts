import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Find student by name and classCode
    const classCode = params.id;
    const studentName = params.keyword;

    const student = await prisma.student.findMany({
      where: {
        name: { contains: studentName },
        silar_class: {
          classCode: classCode,
        },
      },
      include: {
        silar_class: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        {
          status: "error",
          message:
            "Student not found for the provided classCode and studentName",
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ status: "success", student }, { status: 200 });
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
