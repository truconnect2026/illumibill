"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { useToast } from "@/ui/toast";

export default function BillingPage() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [credits, setCredits] = useState(0);
  const [subscriptionActive, setSubscriptionActive] = useState(false);
  const [freeUsed, setFreeUsed] = useState(0);

  useEffect(() => {
    setFreeUsed(Number(localStorage.getItem("illumibill-free-used") || "0"));
    const savedEmail = localStorage.getItem("illumibill-email") || "";
    setEmail(savedEmail);
    if (savedEmail) {
      fetch(`/api/entitlements?email=${encodeURIComponent(savedEmail)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.entitlement) {
            setCredits(data.entitlement.credits);
            setSubscriptionActive(data.entitlement.subscriptionActive);
          }
        })
        .catch(() => null);
    }
  }, []);

  const handleCheckout = async (mode: "payment" | "subscription") => {
    if (!email) {
      toast({ title: "Add your email", description: "Enter an email to attach your credits." });
      return;
    }
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, email })
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 pb-16 pt-10">
      <nav className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-lg font-semibold">
          IllumiBill
        </Link>
        <Button variant="outline" size="sm" asChild>
          <Link href="/app">Back to app</Link>
        </Button>
      </nav>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Card>
          <CardHeader>
            <p className="text-sm font-semibold">Entitlement status</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">Source of truth from Stripe webhooks.</p>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Free used</p>
              <p className="mt-2 text-lg font-semibold">{freeUsed} / 1</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Credits remaining</p>
              <p className="mt-2 text-lg font-semibold">{credits}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Subscription</p>
              <div className="mt-2 flex items-center gap-2">
                <p className="text-lg font-semibold">{subscriptionActive ? "Active" : "Inactive"}</p>
                {subscriptionActive ? <Badge className="border-emerald-100 bg-emerald-50 text-emerald-700">Pro</Badge> : null}
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">Billing email</label>
              <input
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  localStorage.setItem("illumibill-email", event.target.value);
                }}
                placeholder="you@company.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <p className="text-sm font-semibold">Buy credits</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">One-time purchase.</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-2xl font-semibold">$19</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">5 analyses stored to your email.</p>
              <Button onClick={() => handleCheckout("payment")}>Buy 5 Analyses</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <p className="text-sm font-semibold">Pro Unlimited</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Subscription plan.</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-2xl font-semibold">$49/mo</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Unlimited analysis with priority flags.</p>
              <Button onClick={() => handleCheckout("subscription")}>Subscribe Pro Unlimited</Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
