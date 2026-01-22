import { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";
import { focusRing, layout } from "@/lib/ui-tokens";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <nav className="no-print border-b border-white/60 bg-white/70 backdrop-blur-sm">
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
      <main className={cn(layout.container, layout.page, layout.pageContent)}>{children}</main>
    </div>
  );
}