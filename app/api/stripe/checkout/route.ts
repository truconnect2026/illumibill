import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const mode = body.mode as "payment" | "subscription";
  const email = body.email as string | undefined;

  if (!mode || !email) {
    return NextResponse.json({ error: "Missing mode or email" }, { status: 400 });
  }

  const priceId =
    mode === "payment" ? process.env.STRIPE_PRICE_CREDITS_PACK : process.env.STRIPE_PRICE_PRO_SUB;

  if (!priceId) {
    return NextResponse.json({ error: "Missing Stripe price configuration" }, { status: 500 });
  }

  const session = await stripe.checkout.sessions.create({
    mode,
    customer_email: email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/billing?success=1`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/billing?canceled=1`
  });

  return NextResponse.json({ url: session.url });
}
