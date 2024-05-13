import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    { message: "PLEASE SPECIFY GAME MODE!" },
    { status: 400 }
  );
}
