"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ResultsHeader } from "@/components/results-header";
import { FindingsCard } from "@/components/findings-card";
import { CategoryBreakdownCard } from "@/components/category-breakdown-card";
import { FiltersBar, type FiltersState } from "@/components/filters-bar";
import { LineItemList } from "@/components/line-item-list";
import { InsightRail } from "@/components/insight-rail";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Skeleton } from "@/ui/skeleton";
import { useToast } from "@/ui/toast";
import { DocumentAnalysis, LineItem } from "@/lib/types";
import { addToHistory, getAnalysisFromHistory, getHistory, getLastAnalysis } from "@/lib/analysis-history";
import { categoryLabels, getItemSeverity, getSeverityRank } from "@/lib/analysis-utils";

const PENDING_TOAST_KEY = "illumibill-pending-toast";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { toast } = useToast();
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FiltersState>({
    flaggedOnly: false,
    severity: "all",
    category: "all",
    sort: "severity"
  });

  useEffect(() => {
    const pending = localStorage.getItem(PENDING_TOAST_KEY);
    if (pending) {
      localStorage.removeItem(PENDING_TOAST_KEY);
      try {
        const payload = JSON.parse(pending) as { title?: string; description?: string };
        toast(payload);
      } catch {
        toast({ title: "Analysis ready", description: "Your report is ready to review." });
      }
    }
  }, [toast]);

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
      if (!loadCached()) {
        setError("No analysis found.");
      }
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
        if (!loadCached()) {
          setError("No analysis found for that id.");
        }
      })
      .catch(() => {
        if (!loadCached()) {
          setError("We couldn't load this analysis. Try the latest report instead.");
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleOpenReport = () => {
    if (!analysis) return;
    const reportUrl = `/app/report?id=${analysis.id}`;
    const opened = window.open(reportUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      toast({ title: "Pop-up blocked", description: "Allow pop-ups to open the printable report." });
    }
  };

  const handlePrint = () => window.print();

  const filteredItems = useMemo(() => {
    if (!analysis) return [] as LineItem[];
    let items = [...analysis.lineItems];

    if (filters.flaggedOnly) {
      items = items.filter((item) => item.flags.length > 0);
    }

    if (filters.severity !== "all") {
      items = items.filter((item) => getItemSeverity(item) === filters.severity);
    }

    if (filters.category !== "all") {
      items = items.filter((item) => item.category === filters.category);
    }

    if (filters.sort === "amount_desc") {
      items.sort((a, b) => b.amount - a.amount);
    } else if (filters.sort === "severity") {
      items.sort((a, b) => {
        const severityDiff = getSeverityRank(getItemSeverity(b)) - getSeverityRank(getItemSeverity(a));
        if (severityDiff !== 0) return severityDiff;
        return b.amount - a.amount;
      });
    } else {
      items.sort((a, b) => a.index - b.index);
    }

    return items;
  }, [analysis, filters]);

  const categories = useMemo(() => {
    if (!analysis) return [];
    const uniqueCategories = Array.from(new Set(analysis.lineItems.map((item) => item.category))) as LineItem["category"][];
    return uniqueCategories.map((category) => ({
      value: category,
      label: categoryLabels[category]
    }));
  }, [analysis]);

  if (loading) {
    return (
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 pb-16 pt-10">
        <div className="space-y-4">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-10 w-1/2" />
          <Skeleton className="h-28 w-full" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.6fr]">
          <div className="space-y-6">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-64 w-full" />
        </div>
      </main>
    );
  }

  if (!analysis) {
    return (
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 pb-16 pt-10">
        <Card>
          <CardContent className="space-y-3 pt-6 text-center">
            <p className="text-sm font-semibold">No analysis found.</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">{error || "Run a new analysis to see results."}</p>
            <Button asChild>
              <Link href="/app">Start new analysis</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 pb-16 pt-10">
      <nav className="flex flex-wrap items-center justify-between gap-3 no-print">
        <Link href="/" className="text-lg font-semibold">
          IllumiBill
        </Link>
      </nav>

      <ResultsHeader analysis={analysis} onOpenReport={handleOpenReport} onPrint={handlePrint} />

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.6fr]">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <FindingsCard items={analysis.lineItems} />
            <CategoryBreakdownCard items={analysis.lineItems} />
          </div>

          <Card className="print-card">
            <CardHeader>
              <div>
                <p className="text-sm font-semibold">Line item analysis</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  Filter, sort, and expand to view details, explanations, and benchmarks.
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <FiltersBar
                filters={filters}
                categories={categories}
                totalCount={analysis.lineItems.length}
                filteredCount={filteredItems.length}
                onChange={setFilters}
                onReset={() =>
                  setFilters({
                    flaggedOnly: false,
                    severity: "all",
                    category: "all",
                    sort: "severity"
                  })
                }
              />
              {filteredItems.length ? (
                <LineItemList items={filteredItems} />
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                  No items match these filters. Reset to view all line items.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <InsightRail analysis={analysis} onOpenReport={handleOpenReport} onPrint={handlePrint} />
        </div>
      </section>
    </main>
  );
}
