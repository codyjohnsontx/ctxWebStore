import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { token?: string };

  if (!body.token) {
    return NextResponse.json({ success: false, message: "Missing token" }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
