import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify classCode!",
      example: {
        "api/assesments/silar_class/1": "Get All Class Assesments Data",
      },
    },
    { status: 400 }
  );
}
