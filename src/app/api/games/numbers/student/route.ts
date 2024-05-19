import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Student id!",
      example: {
        "api/games/numbers/student/1": "Get All Student1's Numberes Data",
      },
    },
    { status: 400 }
  );
}
