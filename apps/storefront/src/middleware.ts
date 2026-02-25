import { NextRequest, NextResponse } from "next/server";

const ATTRIBUTION_COOKIE = "ctx_attribution";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const { searchParams } = request.nextUrl;

  const source = searchParams.get("utm_source");
  const medium = searchParams.get("utm_medium");
  const campaign = searchParams.get("utm_campaign");

  const isDealerSpikeRef = source === "dealerspike" && medium === "referral" && campaign === "ctx_nav";

  if (isDealerSpikeRef) {
    response.cookies.set(
      ATTRIBUTION_COOKIE,
      JSON.stringify({
        source,
        medium,
        campaign,
        capturedAt: new Date().toISOString()
      }),
      {
        path: "/",
        maxAge: 60 * 60 * 24 * 90,
        sameSite: "lax"
      }
    );
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
