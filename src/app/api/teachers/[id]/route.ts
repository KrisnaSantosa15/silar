import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const teacher = await prisma.teacher.findUnique({
      where: { id: id },
    });
    if (!teacher) {
      return NextResponse.json(
        { status: "error", message: "Teacher Not Found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ status: "success", teacher }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function PUT(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const teacher = await prisma.teacher.findUnique({
      where: { id: id },
    });

    if (!teacher) {
      return NextResponse.json(
        { status: "error", message: "Teacher Not Found" },
        { status: 404 }
      );
    }

    const data = await req.json();
    const { name, userId } = data;

    const updatedTeacher = await prisma.teacher.update({
      where: { id: id },
      data: {
        name,
        userId,
      },
    });

    return NextResponse.json(
      {
        status: "success",
        message: "Teacher Updated Successfully",
        updatedTeacher,
      },
      { status: 200 }
    );
  } catch (error: any) {
    if (error.code === "P2002" && error.meta?.target?.includes("userId")) {
      return NextResponse.json(
        {
          status: "error",
          message: "User Id already exists. Please choose a different one.",
        },
        { status: 400 }
      );
    } else {
      return NextResponse.json(
        { status: "error", message: error.message || "Internal Server Error" },
        { status: 500 }
      );
    }
  }
}

export async function DELETE(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);

    const teacherExists = await prisma.teacher.findUnique({
      where: { id: id },
    });

    if (!teacherExists) {
      return NextResponse.json(
        { status: "error", message: "Teacher Not Found" },
        { status: 404 }
      );
    }

    const teacher = await prisma.teacher.delete({
      where: { id: id },
    });
    return NextResponse.json(
      { status: "success", message: "Teacher Deleted Successfully", teacher },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
