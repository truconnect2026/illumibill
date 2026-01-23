import { Card, CardContent, CardHeader } from "@/ui/card";
import { Button } from "@/ui/button";
import { Badge } from "@/ui/badge";
import { Download, MessageCircle, ShieldCheck } from "lucide-react";
import { DocumentAnalysis } from "@/lib/types";
import { formatCurrency } from "@/lib/analysis-utils";
import { typography } from "@/lib/ui-tokens";

export function InsightRail({
  analysis,
  onOpenReport,
  onPrint
}: {
  analysis: DocumentAnalysis;
  onOpenReport?: () => void;
  onPrint?: () => void;
}) {
  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <Card className="sticky top-6">
      <CardHeader>
        <p className={typography.sectionTitle}>Next actions</p>
        <p className="text-[15px] font-semibold text-white">Suggested follow-ups</p>
      </CardHeader>
      <CardContent className="space-y-5 text-sm">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-300" />
            <p className="font-medium text-white">Priority checklist</p>
          </div>
          <ul className="list-disc space-y-2 pl-4 text-xs text-white/60">
            <li>Request itemized CPT/HCPCS or task descriptions for every flagged item.</li>
            <li>Ask for any negotiated or prompt-pay discounts available.</li>
            <li>Compare flagged charges to insurer or state benchmarks.</li>
          </ul>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-sky-300" />
            <p className="font-medium text-white">Script for billing</p>
          </div>
          <p className="text-xs text-white/60">
            "Could you provide the itemized codes, justification for the flagged amounts, and any available
            adjustments or discounts?"
          </p>
        </div>
        {analysis.summary.estimatedOverpayRange ? (
          <div className="rounded-[18px] border border-amber-400/40 bg-amber-400/15 px-3 py-2 text-xs text-amber-200">
            <p className="font-semibold">Reference estimate</p>
            <p>
              Potential overpay range: {formatCurrency(analysis.summary.estimatedOverpayRange[0])} -
              {formatCurrency(analysis.summary.estimatedOverpayRange[1])}
            </p>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Download className="mr-2 h-4 w-4" />
            Print to PDF
          </Button>
          <Button size="sm" onClick={onOpenReport} disabled={!onOpenReport}>
            Download report
          </Button>
          <Badge className="border-white/10 bg-white/10 text-white/70">Shareable</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
