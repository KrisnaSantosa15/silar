import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Extract classCode and studentId from params
    const adventureId = parseInt(params.adventureId);
    const studentId = parseInt(params.studentId);
    // Convert studentId to integer

    // Find student by id and studentId
    const assesment = await prisma.assesment.findFirst({
      where: {
        id: adventureId,
        type: "ADVENTURE",
        studentId: studentId,
      },
      include: {
        student: {
          include: {
            silar_class: true,
          },
        },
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
