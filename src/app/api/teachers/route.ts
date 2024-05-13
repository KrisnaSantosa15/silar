import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const teachers = await prisma.teacher.findMany({});
  if (teachers.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Teachers Found" },
      { status: 404 }
    );
  return NextResponse.json({ status: "success", teachers }, { status: 200 });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, userId } = data;

    // Validate userId
    if (!userId) {
      return NextResponse.json(
        { status: "error", message: "User Id is required." },
        { status: 400 }
      );
    }

    // Check userId exists in users table
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      return NextResponse.json(
        { status: "error", message: "User Id not found." },
        { status: 404 }
      );
    }

    const teacher = await prisma.teacher.create({
      data: {
        name,
        userId,
      },
    });
    return NextResponse.json({ status: "success", teacher }, { status: 201 });
  } catch (error: any) {
    // Handling unique constraint violation error
    if (error.code === "P2002" && error.meta?.target?.includes("userId")) {
      // Unique constraint violation on userId
      return NextResponse.json(
        {
          status: "error",
          message: "User Id already exists. Please choose a different one.",
        },
        { status: 400 }
      );
    } else {
      // Other errors
      return NextResponse.json(
        { status: "error", message: error.message || "Internal Server Error" },
        { status: 500 }
      );
    }
  }
}
