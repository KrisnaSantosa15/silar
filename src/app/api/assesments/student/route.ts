import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Student id!",
      example: {
        "api/assesments/student/1": "Get All Student1's Assesment Data",
      },
    },
    { status: 400 }
  );
}
