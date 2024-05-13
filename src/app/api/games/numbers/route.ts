import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const numbersMode = await prisma.numbers.findMany({});
  if (numbersMode.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Numbers Data Found" },
      { status: 404 }
    );
  return NextResponse.json({ status: "success", numbersMode }, { status: 200 });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { studentId, duration, number } = data;

    if (!studentId || !duration || !number) {
      return NextResponse.json(
        { status: "error", message: "Please provide all required fields" },
        { status: 400 }
      );
    }

    const newNumber = await prisma.numbers.create({
      data: {
        studentId,
        duration,
        number,
      },
    });

    return NextResponse.json({ status: "success", newNumber }, { status: 201 });
  } catch (error: any) {
    // Other errors
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
