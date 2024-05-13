import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Teacher Id!",
      example: {
        "api/assesments/teacher/1": "Get All Teacher1's Assesments Data",
      },
    },
    { status: 400 }
  );
}
