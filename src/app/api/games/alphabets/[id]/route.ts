import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const id = parseInt(params.id);
    const alphabet = await prisma.alphabets.findUnique({
      where: { id: id },
      include: {
        student: true,
      },
    });
    if (!alphabet) {
      return NextResponse.json(
        { status: "error", message: "Alphabet Data Not Found" },
        { status: 200 }
      );
    }
    return NextResponse.json({ status: "success", alphabet }, { status: 200 });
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
    const alphabetData = await prisma.alphabets.findUnique({
      where: { id: id },
    });

    if (!alphabetData) {
      return NextResponse.json(
        { status: "error", message: "Alphabet Data Not Found" },
        { status: 200 }
      );
    }

    const data = await req.json();
    const { duration, alphabet } = data;

    const updatedAlphabet = await prisma.alphabets.update({
      where: { id: id },
      data: {
        duration,
        alphabet,
      },
    });

    return NextResponse.json(
      { status: "success", updatedAlphabet },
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
    const alphabet = await prisma.alphabets.findUnique({
      where: { id: id },
    });

    if (!alphabet) {
      return NextResponse.json(
        { status: "error", message: "Alphabet Data Not Found" },
        { status: 200 }
      );
    }

    await prisma.alphabets.delete({
      where: { id: id },
    });

    return NextResponse.json({ status: "success", alphabet }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { status: "error", message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
