import Link from "next/link";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-16">
      <header className="flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold">
          IllumiBill
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/privacy">Privacy</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/billing">Billing</Link>
          </Button>
          <Button asChild>
            <Link href="/app">Analyze a bill</Link>
          </Button>
        </div>
      </header>

      <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Badge className="border-indigo-200 bg-indigo-50 text-indigo-700">Bill decoder</Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-[40px]">
            Understand any bill in minutes.
          </h1>
          <p className="text-base text-[hsl(var(--muted-foreground))]">
            IllumiBill turns medical, legal, and complex invoices into plain-English insights with clear flags,
            benchmarks, and next steps.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/app">Analyze a bill</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/app?demo=1">Try demo</Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>Private by default</span>
            <span>&middot;</span>
            <span>No database required</span>
            <span>&middot;</span>
            <span>Clear flags & explanations</span>
          </div>
        </div>
        <Card className="overflow-hidden">
          <CardHeader>
            <p className="text-sm font-semibold">What you get</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">Premium reporting, ready to share.</p>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            {[
              "KPI summary + risk score",
              "Top findings with explanations",
              "Benchmarks and reference ranges",
              "Print-ready report"
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">Pricing preview</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Start free, then add credits or go unlimited.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <p className="text-sm font-semibold">Free</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">1 analysis</p>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">$0</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Perfect for a single bill.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <p className="text-sm font-semibold">Credits pack</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">5 analyses</p>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">$19</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Use anytime, no subscription.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <p className="text-sm font-semibold">Pro</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Unlimited</p>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">$49/mo</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Always on, priority results.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
