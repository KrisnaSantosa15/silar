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
      },
    });
    if (!student) {
      return NextResponse.json(
        { status: "error", message: "Student Not Found" },
        { status: 404 }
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

export async function PUT(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const student = await prisma.student.findUnique({
      where: { id: id },
    });

    if (!student) {
      return NextResponse.json(
        { status: "error", message: "Student Not Found" },
        { status: 404 }
      );
    }

    const data = await req.json();
    const { name, classCode } = data;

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

    const updatedTeacher = await prisma.student.update({
      where: { id: id },
      data: {
        name,
        classCode,
      },
    });

    return NextResponse.json(
      {
        status: "success",
        message: "Student Updated Successfully",
        updatedTeacher,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);

    const studentExist = await prisma.student.findUnique({
      where: { id: id },
    });

    if (!studentExist) {
      return NextResponse.json(
        { status: "error", message: "Student Not Found" },
        { status: 404 }
      );
    }

    const student = await prisma.student.delete({
      where: { id: id },
    });
    return NextResponse.json(
      { status: "success", message: "Student Deleted Successfully", student },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
