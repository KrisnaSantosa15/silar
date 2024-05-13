import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const users = await prisma.user.findMany({});
  if (users.length === 0)
    return NextResponse.json(
      { status: "error", message: "No Users Found" },
      { status: 404 }
    );
  return NextResponse.json({ status: "success", users }, { status: 200 });
}
