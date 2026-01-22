import { Card } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/ui/tooltip";
import { typography } from "@/lib/ui-tokens";

const toneStyles: Record<string, string> = {
  calm: "border-slate-200 text-slate-500",
  alert: "border-amber-100 bg-amber-50 text-amber-700",
  risk: "border-rose-100 bg-rose-50 text-rose-700"
};

export function KpiStrip({
  total,
  flags,
  riskScore,
  docType
}: {
  total: string;
  flags: number;
  riskScore: number;
  docType: string;
}) {
  const riskTone = riskScore > 70 ? "risk" : riskScore > 40 ? "alert" : "calm";

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <Card className="px-5 py-4 print-card">
        <p className={typography.label}>Total</p>
        <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">{total}</p>
      </Card>
      <Card className="px-5 py-4 print-card">
        <p className={typography.label}>Flags</p>
        <div className="mt-2 flex items-center gap-2">
          <p className="text-2xl font-semibold tabular-nums text-slate-900">{flags}</p>
          <Badge className="border-amber-100 bg-amber-50 text-amber-700">Review suggested</Badge>
        </div>
      </Card>
      <Card className="px-5 py-4 print-card">
        <p className={typography.label}>Risk score</p>
        <div className="mt-2 flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <p className="text-2xl font-semibold tabular-nums text-slate-900">{riskScore}</p>
              </TooltipTrigger>
              <TooltipContent>Composite score based on severity, outliers, and duplicates.</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Badge className={cn(toneStyles[riskTone])}>{riskScore > 70 ? "High" : riskScore > 40 ? "Med" : "Low"}</Badge>
        </div>
      </Card>
      <Card className="px-5 py-4 print-card">
        <p className={typography.label}>Doc type</p>
        <p className="mt-2 text-2xl font-semibold capitalize text-slate-900">{docType}</p>
      </Card>
    </div>
  );
}