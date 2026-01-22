"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ResultsHeader } from "@/components/results-header";
import { FindingsCard } from "@/components/findings-card";
import { CategoryBreakdownCard } from "@/components/category-breakdown-card";
import { LineItemList } from "@/components/line-item-list";
import { PrintStyles } from "@/components/print-styles";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Skeleton } from "@/ui/skeleton";
import { DocumentAnalysis } from "@/lib/types";
import { addToHistory, getAnalysisFromHistory, getHistory, getLastAnalysis } from "@/lib/analysis-history";

export default function ReportPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCached = () => {
      if (id) {
        const cached = getAnalysisFromHistory(id) || getLastAnalysis();
        if (cached) {
          setAnalysis(cached);
          return true;
        }
        return false;
      }
      const history = getHistory();
      if (history.length) {
        setAnalysis(history[0]);
        return true;
      }
      const last = getLastAnalysis();
      if (last) {
        setAnalysis(last);
        return true;
      }
      return false;
    };

    if (!id) {
      loadCached();
      setLoading(false);
      return;
    }

    fetch(`/api/analysis?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.analysis) {
          setAnalysis(data.analysis);
          addToHistory(data.analysis);
          return;
        }
        loadCached();
      })
      .catch(() => {
        loadCached();
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!analysis) return;
    const timer = setTimeout(() => window.print(), 400);
    return () => clearTimeout(timer);
  }, [analysis]);

  if (loading) {
    return (
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-6 pb-16 pt-10">
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </main>
    );
  }

  if (!analysis) {
    return (
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 pb-16 pt-10">
        <Card>
          <CardContent className="space-y-3 pt-6 text-center">
            <p className="text-sm font-semibold">No report found.</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">Run a new analysis to generate a report.</p>
            <Button asChild>
              <Link href="/app">Start new analysis</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <PrintStyles>
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 pb-16 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <Link href="/" className="text-lg font-semibold">
            IllumiBill
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              Print report
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/app/results?id=${analysis.id}`}>Back to results</Link>
            </Button>
          </div>
        </div>

        <ResultsHeader analysis={analysis} showActions={false} />

        <div className="grid gap-6 md:grid-cols-2">
          <FindingsCard items={analysis.lineItems} />
          <CategoryBreakdownCard items={analysis.lineItems} />
        </div>

        <Card className="print-card print-page-break">
          <CardHeader>
            <p className="text-sm font-semibold">Line item details</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              All items expanded for sharing and offline review.
            </p>
          </CardHeader>
          <CardContent>
            <LineItemList items={analysis.lineItems} expanded />
          </CardContent>
        </Card>
      </main>
    </PrintStyles>
  );
}
