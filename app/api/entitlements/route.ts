import { NextRequest, NextResponse } from "next/server";
import { getEntitlementByEmail } from "@/lib/entitlements";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "Missing email" }, { status: 400 });
  }
  const entitlement = getEntitlementByEmail(email);
  return NextResponse.json({ entitlement });
}
