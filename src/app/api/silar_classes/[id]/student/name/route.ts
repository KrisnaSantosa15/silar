import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Student Name",
      example: {
        "api/silar_classes/student/name/john": "Get Student by Name",
      },
    },
    { status: 400 }
  );
}
