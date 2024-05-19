import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Please Specify Game Mode!",
      url: {
        "api/games/adventures": "Adventure Mode",
        "api/games/alphabets": "Alphabets Mode",
        "api/games/numbers": "Numbers Mode",
      },
    },
    { status: 400 }
  );
}
