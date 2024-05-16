import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Class Name",
      example: {
        "api/silar_classes/student/name/john": "Get Class by Name",
      },
    },
    { status: 400 }
  );
}
