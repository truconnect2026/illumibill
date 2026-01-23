import Link from "next/link";
import { Button } from "@/ui/button";
import { Badge } from "@/ui/badge";
import { KpiStrip } from "@/components/kpi-strip";
import { DocumentAnalysis } from "@/lib/types";
import { formatCurrency, formatDate, formatTime } from "@/lib/analysis-utils";
import { typography } from "@/lib/ui-tokens";

export function ResultsHeader({
  analysis,
  onOpenReport,
  onPrint,
  showActions = true
}: {
  analysis: DocumentAnalysis;
  onOpenReport?: () => void;
  onPrint?: () => void;
  showActions?: boolean;
}) {
  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge className="neon-gradient text-white">Report</Badge>
          <h1 className={typography.h1}>Analysis results</h1>
          <p className="text-xs text-white/60">
            Generated {formatDate(analysis.createdAt)} at {formatTime(analysis.createdAt)}
          </p>
        </div>
        {showActions ? (
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/app">New analysis</Link>
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint}>
              Print report
            </Button>
            <Button size="sm" onClick={onOpenReport} disabled={!onOpenReport}>
              Download report
            </Button>
          </div>
        ) : null}
      </div>

      <KpiStrip
        total={formatCurrency(analysis.summary.total)}
        flags={analysis.summary.flaggedCount}
        riskScore={analysis.summary.riskScore}
        docType={analysis.docType}
      />
    </section>
  );
}
