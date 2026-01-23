"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";
import { dividers, focusRing, layout, surfaces } from "@/lib/ui-tokens";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isReport = pathname?.startsWith("/app/report");

  return (
    <div className="min-h-screen">
      {!isReport ? (
        <nav className={cn("no-print border-b bg-white/70 backdrop-blur-sm", dividers.strong)}>
          <div className={cn(layout.container, "flex flex-wrap items-center justify-between gap-4 py-4")}>
            <Link href="/" className={cn("rounded-lg text-lg font-semibold", focusRing)}>
              IllumiBill
            </Link>
            <div className="flex flex-wrap items-center gap-2 text-sm">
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
      <main className={cn(layout.container, layout.page, layout.pageContent)}>
        {isReport ? <>{children}</> : <div className={cn(surfaces.canvas, "p-6 sm:p-8")}>{children}</div>}
      </main>
    </div>
  );
}
