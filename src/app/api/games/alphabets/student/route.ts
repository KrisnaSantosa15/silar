import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Student id!",
      example: {
        "api/games/alphabets/student/1": "Get All Student1's Alphabets Data",
      },
    },
    { status: 400 }
  );
}
