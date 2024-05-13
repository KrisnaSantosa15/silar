import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const adventuresMode = await prisma.adventures_mode.findMany({});
  if (adventuresMode.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Students Found" },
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
    const { name, classCode } = data;

    if (!name) {
      return NextResponse.json(
        { status: "error", message: "Name is required" },
        { status: 400 }
      );
    }

    if (!classCode) {
      return NextResponse.json(
        { status: "error", message: "Class Code is required" },
        { status: 400 }
      );
    }

    // Check if class code exists
    const classExists = await prisma.silar_class.findUnique({
      where: { classCode: classCode },
    });

    if (!classExists) {
      return NextResponse.json(
        { status: "error", message: "Class Code Doesn't Exists" },
        { status: 404 }
      );
    }

    const student = await prisma.student.create({
      data: {
        name,
        classCode,
      },
    });
    return NextResponse.json({ status: "success", student }, { status: 201 });
  } catch (error: any) {
    // Other errors
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
