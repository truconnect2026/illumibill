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
      <div className="flex flex-col gap-6">
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <Card>
        <CardContent className="space-y-3 pt-6 text-center">
          <p className="text-sm font-semibold">No report found.</p>
          <p className="text-xs text-white/60">Run a new analysis to generate a report.</p>
          <Button asChild>
            <Link href="/app">Start new analysis</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <PrintStyles>
      <div className="space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            Print report
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/app/results?id=${analysis.id}`}>Back to results</Link>
          </Button>
        </div>

        <div className="border-b border-white/10 pb-6">
          <ResultsHeader analysis={analysis} showActions={false} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <FindingsCard items={analysis.lineItems} />
          <CategoryBreakdownCard items={analysis.lineItems} />
        </div>

        <Card className="print-card print-page-break">
          <CardHeader>
            <p className="text-sm font-semibold">Line item details</p>
            <p className="text-xs text-white/60">
              All items expanded for sharing and offline review.
            </p>
          </CardHeader>
          <CardContent>
            <LineItemList items={analysis.lineItems} expanded />
          </CardContent>
        </Card>
      </div>
    </PrintStyles>
  );
}
