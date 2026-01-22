import { Card, CardContent, CardHeader } from "@/ui/card";
import { Button } from "@/ui/button";
import { Badge } from "@/ui/badge";
import { Download, MessageCircle, ShieldCheck } from "lucide-react";
import { DocumentAnalysis } from "@/lib/types";
import { formatCurrency } from "@/lib/analysis-utils";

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
        <p className="text-sm font-semibold">Insight rail</p>
        <p className="text-xs text-[hsl(var(--muted-foreground))]">Next actions and scripts.</p>
      </CardHeader>
      <CardContent className="space-y-5 text-sm">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <p className="font-medium">Next actions</p>
          </div>
          <ul className="list-disc space-y-2 pl-4 text-xs text-[hsl(var(--muted-foreground))]">
            <li>Request itemized CPT/HCPCS or task descriptions for every flagged item.</li>
            <li>Ask for any negotiated or prompt-pay discounts available.</li>
            <li>Compare flagged charges to insurer or state benchmarks.</li>
          </ul>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-indigo-500" />
            <p className="font-medium">Script for billing</p>
          </div>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            "Could you provide the itemized codes, justification for the flagged amounts, and any available
            adjustments or discounts?"
          </p>
        </div>
        {analysis.summary.estimatedOverpayRange ? (
          <div className="rounded-xl border border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-700">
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
          <Badge>Shareable</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
