import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const assesment = await prisma.assesment.findUnique({
      where: { id: id },
    });
    if (!assesment) {
      return NextResponse.json(
        { status: "error", message: "Assesment Not Found" },
        { status: 200 }
      );
    }
    return NextResponse.json({ status: "success", assesment }, { status: 200 });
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
    const assesment = await prisma.assesment.findUnique({
      where: { id: id },
    });

    if (!assesment) {
      return NextResponse.json(
        { status: "error", message: "Assesment Not Found" },
        { status: 200 }
      );
    }

    const data = await req.json();
    const {
      studentId,
      classCode,
      fluency,
      clarity,
      comprehension,
      type,
      learned,
    } = data;

    // Check studentId and classCode exists
    const student = await prisma.student.findUnique({
      where: { id: studentId },
    });
    const silarClass = await prisma.silar_class.findUnique({
      where: { classCode: classCode },
    });
    if (!student) {
      return NextResponse.json(
        { status: "error", message: "Student not found" },
        { status: 200 }
      );
    }
    if (!silarClass) {
      return NextResponse.json(
        { status: "error", message: "Class not found" },
        { status: 200 }
      );
    }

    const updatedAssesment = await prisma.assesment.update({
      where: { id: id },
      data: {
        studentId,
        classCode,
        fluency,
        clarity,
        comprehension,
        type,
        learned,
      },
    });

    return NextResponse.json(
      {
        status: "success",
        message: "Assesment Updated Successfully",
        updatedAssesment,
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

    const assesmentExist = await prisma.assesment.findUnique({
      where: { id: id },
    });

    if (!assesmentExist) {
      return NextResponse.json(
        { status: "error", message: "Assesment Not Found" },
        { status: 200 }
      );
    }

    const assesment = await prisma.assesment.delete({
      where: { id: id },
    });
    return NextResponse.json(
      {
        status: "success",
        message: "Assesment Deleted Successfully",
        assesment,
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
