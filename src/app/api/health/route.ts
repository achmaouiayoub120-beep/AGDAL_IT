import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "agdal-it-web",
      timestamp: new Date().toISOString(),
      checks: {
        authSecret: Boolean(process.env.AUTH_SECRET),
        juryToken: Boolean(process.env.JURY_ACCESS_TOKEN),
        resend: Boolean(process.env.RESEND_API_KEY),
      },
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}
