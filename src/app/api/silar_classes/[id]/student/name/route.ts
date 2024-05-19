import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: any, { params }: any) {
  try {
    const url = new URL(req.url);
    const keyword = url?.searchParams?.get("keyword") || "";

    let student = null;

    // Find silar class by teacher id
    const classCodeParam = params.id;

    if (keyword && keyword.trim() !== "") {
      student = await prisma.student.findMany({
        where: {
          name: { contains: keyword },
          silar_class: {
            classCode: classCodeParam,
          },
        },
        include: {
          silar_class: true,
        },
      });

      if (!student) {
        return NextResponse.json(
          { status: "error", message: "Student Not Found" },
          { status: 200 }
        );
      }

      if (student.length === 0) {
        return NextResponse.json(
          { status: "error", message: "No Student Found" },
          { status: 200 }
        );
      }

      return NextResponse.json(
        { status: "success", keyword, student },
        { status: 200 }
      );
    } else {
      student = await prisma.student.findMany({
        where: {
          silar_class: {
            classCode: classCodeParam,
          },
        },
        include: {
          silar_class: true,
        },
      });

      if (!student) {
        return NextResponse.json(
          { status: "error", message: "Student Not Found" },
          { status: 200 }
        );
      }

      if (student.length === 0) {
        return NextResponse.json(
          { status: "error", message: "No Students Found" },
          { status: 200 }
        );
      }

      return NextResponse.json({ status: "success", student }, { status: 200 });
    }
  } catch (error: any) {
    return NextResponse.json(
      {
        status: "error",
        message: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
