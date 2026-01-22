import { NextRequest, NextResponse } from "next/server";
import { decrementCreditsByEmail } from "@/lib/entitlements";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = body.email as string | undefined;
  if (!email) {
    return NextResponse.json({ error: "Missing email" }, { status: 400 });
  }
  const entitlement = decrementCreditsByEmail(email);
  return NextResponse.json({ entitlement });
}
