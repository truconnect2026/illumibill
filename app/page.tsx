import Link from "next/link";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { cta, dividers, focusRing, layout, surfaces, typography } from "@/lib/ui-tokens";

export default function HomePage() {
  return (
    <main className={cn(surfaces.page, "pb-24")}>
      <div className={cn(layout.container, "pt-10")}>
        <div className={cn(surfaces.canvas, "overflow-hidden")}>
          <div className={cn("divide-y", dividers.dark)}>
            <section className="px-6 py-10 sm:px-8 sm:py-12">
              <div className="rounded-[28px] border border-white/12 bg-white/5">
                <div className="space-y-8 px-6 pb-10 pt-6 sm:px-8">
                  <header className="flex flex-wrap items-center justify-between gap-4">
                    <Link href="/" className={cn("rounded-full text-sm font-semibold tracking-wide", focusRing)}>
                      IllumiBill
                    </Link>
                    <div className="flex flex-wrap items-center gap-3">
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
                  <div className="border-b border-white/12" />

                  <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-7">
                      <Badge className="border border-indigo-400/40 bg-indigo-400/10 text-indigo-200">Bill decoder</Badge>
                      <h1 className={cn(typography.h1, "text-white")}>Understand any bill in minutes.</h1>
                      <p className={typography.lead}>
                        IllumiBill turns medical, legal, and complex invoices into plain-English insights with clear flags,
                        benchmarks, and next steps.
                      </p>
                      <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                        <div className="flex flex-wrap gap-3">
                          <Button size="lg" className={cn("w-full text-base sm:w-auto", cta.primary)} asChild>
                            <Link href="/app">
                              <Sparkles className="mr-2 h-4 w-4" />
                              Analyze a bill
                            </Link>
                          </Button>
                          <Button variant="outline" size="lg" className={cn("w-full sm:w-auto", cta.secondary)} asChild>
                            <Link href="/app?demo=1">Try demo</Link>
                          </Button>
                        </div>
                        <p className="mt-3 text-xs text-white/60">No sign-up required. Reports stay private by default.</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-white/50">
                        <span>Private by default</span>
                        <span>&middot;</span>
                        <span>No database required</span>
                        <span>&middot;</span>
                        <span>Clear flags & explanations</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <p className={typography.label}>Product preview</p>
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
                          Live sample
                        </span>
                      </div>
                      <div className="relative">
                        <div className="absolute -inset-4 rounded-[32px] border border-white/10 bg-white/5" />
                        <div className="absolute -inset-2 rounded-[30px] border border-white/15 bg-white/10" />
                        <div className="relative max-h-[320px] space-y-3 overflow-hidden">
                          <Card className="overflow-hidden">
                            <CardContent className="grid grid-cols-3 gap-4 pt-5 text-sm">
                              <div>
                                <p className="text-xs uppercase tracking-[0.2em] text-white/50">Total</p>
                                <p className="mt-2 text-lg font-semibold text-white tabular-nums">$1,284</p>
                              </div>
                              <div>
                                <p className="text-xs uppercase tracking-[0.2em] text-white/50">Expected</p>
                                <p className="mt-2 text-lg font-semibold text-white tabular-nums">$980</p>
                              </div>
                              <div>
                                <p className="text-xs uppercase tracking-[0.2em] text-white/50">Flags</p>
                                <p className="mt-2 text-lg font-semibold text-white">3</p>
                              </div>
                            </CardContent>
                          </Card>
                          <Card className="overflow-hidden">
                            <CardHeader>
                              <p className="text-sm font-semibold text-white">Top findings</p>
                              <p className={typography.meta}>Plain-English explanations with actions.</p>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                  <span>Out-of-network charge</span>
                                </div>
                                <span className="rounded-full border border-rose-400/40 bg-rose-400/15 px-2 py-0.5 text-[11px] font-medium text-rose-200">
                                  Overcharge
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                  <span>MRI rate above benchmark</span>
                                </div>
                                <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 text-[11px] font-medium text-amber-200">
                                  Review
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                  <span>Covered by plan</span>
                                </div>
                                <span className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
                                  OK
                                </span>
                              </div>
                            </CardContent>
                          </Card>
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgba(8,11,22,0.95)] to-transparent" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="bg-white/5 px-8 py-12 sm:py-14">
              <div className="grid gap-6 lg:grid-cols-[0.5fr_1fr]">
                  <div className="accent-rail space-y-3">
                  <p className={typography.sectionTitle}>What you get</p>
                  <h2 className={cn(typography.h2, "text-white")}>Premium insight, ready to share.</h2>
                  <p className={typography.body}>Clarity, benchmarks, and a polished report in minutes.</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="h-full">
                    <CardHeader>
                      <p className="text-sm font-semibold text-white">Summary dashboard</p>
                      <p className={typography.meta}>KPIs, risk score, and next steps.</p>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      {[
                        "KPI summary + risk score",
                        "Top findings with explanations",
                        "Benchmarks and reference ranges"
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  <Card className="h-full">
                    <CardHeader>
                      <p className="text-sm font-semibold text-white">Share-ready report</p>
                      <p className={typography.meta}>Built for printing and sharing.</p>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      {[
                        "Flagged charges + reasons",
                        "Suggested actions",
                        "PDF-ready export"
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  </div>
              </div>
            </section>
            <section className={cn(surfaces.band, "px-8 py-12 sm:py-16")}>
              <div className="space-y-6">
                  <div className="accent-rail space-y-2">
                  <h2 className={cn(typography.h2, "text-white")}>Pricing preview</h2>
                  <p className={typography.body}>Start free, then add credits or go unlimited.</p>
                  </div>
                  <div className="grid gap-6 md:grid-cols-3">
                  <Card className="h-full shadow-soft">
                    <CardHeader>
                      <p className="text-sm font-semibold text-white">Free</p>
                      <p className={typography.meta}>1 analysis</p>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-4xl font-semibold text-white tabular-nums">$0</p>
                      <p className={typography.meta}>Perfect for a single bill.</p>
                    </CardContent>
                  </Card>
                  <Card className="h-full border border-indigo-400/40 shadow-soft-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">Credits pack</p>
                        <span className="rounded-full border border-indigo-400/40 bg-indigo-400/15 px-2 py-0.5 text-[11px] font-medium text-indigo-200">
                          Recommended
                        </span>
                      </div>
                      <p className={typography.meta}>5 analyses</p>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-4xl font-semibold text-white tabular-nums">$19</p>
                      <p className={typography.meta}>Use anytime, no subscription.</p>
                    </CardContent>
                  </Card>
                  <Card className="h-full shadow-soft">
                    <CardHeader>
                      <p className="text-sm font-semibold text-white">Pro</p>
                      <p className={typography.meta}>Unlimited</p>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-4xl font-semibold text-white tabular-nums">$49/mo</p>
                      <p className={typography.meta}>Always on, priority results.</p>
                    </CardContent>
                  </Card>
                  </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
