import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
  };

  const source = body.utm_source ?? "";
  const medium = body.utm_medium ?? "";
  const campaign = body.utm_campaign ?? "";

  if (source && medium && campaign) {
    (await cookies()).set("ctx_attribution", JSON.stringify({ source, medium, campaign }), {
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax"
    });
  }

  return NextResponse.json({ received: true });
}
