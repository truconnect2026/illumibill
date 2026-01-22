import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { addCredits, setSubscriptionStatus, upsertEntitlement } from "@/lib/entitlements";

async function getCustomerEmail(customerId: string) {
  const customer = await stripe.customers.retrieve(customerId);
  if ("email" in customer) {
    return customer.email || "";
  }
  return "";
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const customerId = session.customer as string;
    const email = session.customer_email || (customerId ? await getCustomerEmail(customerId) : "");

    if (session.mode === "payment" && customerId) {
      addCredits(customerId, email, 5);
    }

    if (session.mode === "subscription" && customerId) {
      setSubscriptionStatus(customerId, email, true);
    }

    if (customerId && email) {
      upsertEntitlement({
        customerId,
        email,
        credits: 0,
        subscriptionActive: session.mode === "subscription",
        updatedAt: new Date().toISOString()
      });
    }
  }

  if (event.type === "invoice.paid") {
    const invoice = event.data.object;
    const customerId = invoice.customer as string;
    const email = invoice.customer_email || (customerId ? await getCustomerEmail(customerId) : "");
    if (customerId) {
      setSubscriptionStatus(customerId, email, true);
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    const customerId = subscription.customer as string;
    const email = customerId ? await getCustomerEmail(customerId) : "";
    if (customerId) {
      setSubscriptionStatus(customerId, email, false);
    }
  }

  return NextResponse.json({ received: true });
}
