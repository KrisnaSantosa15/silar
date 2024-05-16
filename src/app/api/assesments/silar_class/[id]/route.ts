import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    // Find assesments by teacher id
    const classCodeParams = params.id;
    const assesments = await prisma.assesment.findMany({
      where: { classCode: classCodeParams },
      include: {
        silar_class: true,
      },
    });

    if (!assesments) {
      return NextResponse.json(
        { status: "error", message: "Assesments Not Found" },
        { status: 404 }
      );
    }

    if (assesments.length === 0) {
      return NextResponse.json(
        { status: "error", message: "No Assesments Found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { status: "success", assesments },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
