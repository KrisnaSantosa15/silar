import { NextRequest, NextResponse } from "next/server";

export function generateRandomCode(length: any) {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    code += characters.charAt(randomIndex);
  }
  return code;
}

export async function GET(req: NextRequest) {
  const classCode = generateRandomCode(6);
  return NextResponse.json({ status: "success", classCode }, { status: 200 });
}
