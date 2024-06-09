import { NextRequest, NextResponse } from "next/server";
7;
import { generateRandomCode } from "@/utils/generateRandomCode";

export async function GET(req: NextRequest) {
    const classCode = generateRandomCode(6);
    return NextResponse.json({ status: "success", classCode }, { status: 200 });
}
