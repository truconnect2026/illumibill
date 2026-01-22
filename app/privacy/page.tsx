import Link from "next/link";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { cn } from "@/lib/utils";
import { focusRing, layout, typography } from "@/lib/ui-tokens";

export default function PrivacyPage() {
  return (
    <main className={cn(layout.container, layout.page, layout.pageContent)}>
      <nav className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className={cn("rounded-lg text-lg font-semibold", focusRing)}>
          IllumiBill
        </Link>
        <Button variant="outline" size="sm" asChild>
          <Link href="/app">Back to app</Link>
        </Button>
      </nav>

      <Card>
        <CardHeader>
          <p className="text-sm font-semibold">Privacy stance</p>
          <p className={typography.meta}>Clear, clinical, and minimal retention.</p>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-[hsl(var(--muted-foreground))]">
          <p>
            IllumiBill processes your bill in-memory and stores only the analysis summary in your browser for
            convenience. We do not maintain a database of your documents.
          </p>
          <p>
            Stripe handles payments and stores billing details. Entitlements are stored in a minimal JSON file
            keyed by Stripe customer ID to unlock credits or subscriptions.
          </p>
          <p>You can clear local history at any time by removing site data in your browser settings.</p>
        </CardContent>
      </Card>
    </main>
  );
}