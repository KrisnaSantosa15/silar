import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const number = await prisma.numbers.findUnique({
      where: { id: id },
      include: {
        student: true,
      },
    });
    if (!number) {
      return NextResponse.json(
        { status: "error", message: "Number Data Not Found" },
        { status: 200 }
      );
    }
    return NextResponse.json({ status: "success", number }, { status: 200 });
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
    const numberData = await prisma.numbers.findUnique({
      where: { id: id },
    });

    if (!numberData) {
      return NextResponse.json(
        { status: "error", message: "Number Data Not Found" },
        { status: 200 }
      );
    }

    const data = await req.json();
    const { duration, number } = data;

    const updatedNumber = await prisma.numbers.update({
      where: { id: id },
      data: {
        duration,
        number,
      },
    });

    return NextResponse.json(
      { status: "success", updatedNumber },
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
    const number = await prisma.numbers.findUnique({
      where: { id: id },
    });

    if (!number) {
      return NextResponse.json(
        { status: "error", message: "Number Data Not Found" },
        { status: 200 }
      );
    }

    await prisma.numbers.delete({
      where: { id: id },
    });

    return NextResponse.json({ status: "success", number }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
