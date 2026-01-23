import { Card } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/ui/tooltip";
import { typography } from "@/lib/ui-tokens";

const toneStyles: Record<string, string> = {
  calm: "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
  alert: "border-amber-400/40 bg-amber-400/15 text-amber-200",
  risk: "border-rose-400/40 bg-rose-400/15 text-rose-200"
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
    <Card className="print-card overflow-hidden">
      <div className="grid divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="px-5 py-4">
          <p className={typography.label}>Total</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-white">{total}</p>
        </div>
        <div className="px-5 py-4">
          <p className={typography.label}>Flags</p>
          <div className="mt-2 flex items-center gap-2">
            <p className="text-2xl font-semibold tabular-nums text-white">{flags}</p>
            <Badge className="border-amber-400/40 bg-amber-400/15 text-amber-200">Review suggested</Badge>
          </div>
        </div>
        <div className="px-5 py-4">
          <p className={typography.label}>Risk score</p>
          <div className="mt-2 flex items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <p className="text-2xl font-semibold tabular-nums text-white">{riskScore}</p>
                </TooltipTrigger>
                <TooltipContent>Composite score based on severity, outliers, and duplicates.</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Badge className={cn(toneStyles[riskTone])}>{riskScore > 70 ? "High" : riskScore > 40 ? "Med" : "Low"}</Badge>
          </div>
        </div>
        <div className="px-5 py-4">
          <p className={typography.label}>Doc type</p>
          <p className="mt-2 text-2xl font-semibold capitalize text-white">{docType}</p>
        </div>
      </div>
    </Card>
  );
}
