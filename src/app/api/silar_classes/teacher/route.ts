import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Teacher Id!",
      example: {
        "api/silar_classes/teacher/1": "Get All Teacher1's Silar Classes Data",
      },
    },
    { status: 400 }
  );
}
