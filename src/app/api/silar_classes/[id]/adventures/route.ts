import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const classCode = params.id;
    const url = new URL(req.url);
    const limit = url?.searchParams?.get("limit") || "10";
    const skip = url?.searchParams?.get("skip") || "0";
    const assesment = await prisma.assesment.findMany({
      where: {
        type: "ADVENTURE",
        classCode,
      },
      include: {
        student: true,
      },
      take: parseInt(limit),
      skip: parseInt(skip),
    });

    const count = await prisma.assesment.count({
      where: {
        type: "ADVENTURE",
        classCode,
      },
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

    return NextResponse.json(
      { status: "success", count, assesment },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
