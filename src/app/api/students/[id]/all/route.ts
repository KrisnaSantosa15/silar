import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const student = await prisma.student.findUnique({
      where: { id: id },
      include: {
        silar_class: true,
        adventures: true,
        alphabets: true,
        numbers: true,
        assesment: true,
      },
    });
    if (!student) {
      return NextResponse.json(
        { status: "error", message: "Student Not Found" },
        { status: 200 }
      );
    }
    return NextResponse.json({ status: "success", student }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
