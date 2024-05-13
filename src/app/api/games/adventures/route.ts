import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const adventuresMode = await prisma.adventures.findMany({});
  if (adventuresMode.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Adventures Data Found" },
      { status: 404 }
    );
  return NextResponse.json(
    { status: "success", adventuresMode },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { studentId, duration } = data;

    if (!studentId || !duration) {
      return NextResponse.json(
        { status: "error", message: "Please provide all required fields" },
        { status: 400 }
      );
    }

    const newAdventure = await prisma.adventures.create({
      data: {
        studentId,
        duration,
      },
    });

    return NextResponse.json(
      { status: "success", newAdventure },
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
