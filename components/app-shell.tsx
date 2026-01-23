"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { BarChart3, CreditCard, Home, Shield } from "lucide-react";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";
import { dividers, focusRing, surfaces } from "@/lib/ui-tokens";

const navItems = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/results", label: "Results", icon: BarChart3 },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/privacy", label: "Privacy", icon: Shield }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isReport = pathname?.startsWith("/app/report");
  const showDeviceFrame = searchParams.get("demo") === "1" || searchParams.get("frame") === "1";

  return (
    <div className={cn("min-h-screen text-white/90", surfaces.page)}>
      {!isReport ? (
        <nav className={cn("no-print border-b bg-white/5 backdrop-blur-xl", dividers.dark)}>
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className={cn("rounded-full text-sm font-semibold tracking-wide", focusRing)}>
              IllumiBill
            </Link>
            <div className="hidden flex-wrap items-center gap-2 text-sm sm:flex">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/app">New analysis</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/billing">Billing</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/privacy">Privacy</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/billing">Upgrade</Link>
              </Button>
            </div>
          </div>
        </nav>
      ) : null}

      <main className="relative px-4 pb-24 pt-8 sm:px-6">
        <div className={cn("mx-auto w-full max-w-[420px]", showDeviceFrame && "device-frame")}>
          {isReport ? <>{children}</> : <div className={cn(surfaces.canvas, "p-5 sm:p-6")}>{children}</div>}
        </div>
      </main>

      {!isReport ? (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
          <div className="mx-auto w-full max-w-[420px] px-4 pb-6">
            <div className="glass-card flex items-center justify-between rounded-full border border-white/10 px-4 py-3 backdrop-blur-xl">
              {navItems.map((item) => {
                const active = pathname === item.href || (item.href !== "/app" && pathname?.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex flex-col items-center gap-1 text-[11px] text-white/60",
                      active && "text-white"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border border-white/10",
                        active ? "neon-gradient glow-shadow" : "bg-white/5"
                      )}
                    >
                      <Icon className={cn("h-4 w-4", active ? "text-white" : "text-white/70")} />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
