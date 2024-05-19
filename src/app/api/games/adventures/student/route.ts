import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Student Id!",
      example: {
        "api/games/adventures/student/1": "Get All Student1's Adventure Data",
      },
    },
    { status: 400 }
  );
}
