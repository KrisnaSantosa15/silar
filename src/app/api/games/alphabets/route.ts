import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const alphabetsMode = await prisma.alphabets.findMany({});
  if (alphabetsMode.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Alphabets Data Found" },
      { status: 200 }
    );
  return NextResponse.json(
    { status: "success", alphabetsMode },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { studentId, duration, alphabet } = data;

    if (!studentId || !duration || !alphabet) {
      return NextResponse.json(
        { status: "error", message: "Please provide all required fields" },
        { status: 400 }
      );
    }

    const newAlphabet = await prisma.alphabets.create({
      data: {
        studentId,
        duration,
        alphabet,
      },
    });

    return NextResponse.json(
      { status: "success", newAlphabet },
      { status: 201 }
    );
  } catch (error: any) {
    // Other errors
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
