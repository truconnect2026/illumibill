import { Card, CardContent, CardHeader } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { LineItem } from "@/lib/types";
import { formatCurrency, getItemSeverity, getSeverityRank } from "@/lib/analysis-utils";
import { typography } from "@/lib/ui-tokens";

export function FindingsCard({ items }: { items: LineItem[] }) {
  const flaggedItems = items.filter((item) => item.flags.length > 0);
  const topFindings = flaggedItems
    .slice()
    .sort((a, b) => {
      const severityDiff = getSeverityRank(getItemSeverity(b)) - getSeverityRank(getItemSeverity(a));
      if (severityDiff !== 0) return severityDiff;
      return b.amount - a.amount;
    })
    .slice(0, 3);

  return (
    <Card className="print-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <p className={typography.h3}>Top findings</p>
            <p className={typography.meta}>Highest priority issues by severity and amount.</p>
          </div>
          <Badge className="border-indigo-200 bg-indigo-50 text-indigo-700">Top 3</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {topFindings.length ? (
          topFindings.map((item) => {
            const severity = getItemSeverity(item);
            const topFlag = item.flags.reduce((current, flag) => {
              return getSeverityRank(flag.severity) > getSeverityRank(current.severity) ? flag : current;
            }, item.flags[0]);
            return (
              <div key={item.index} className="rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-amber-800">{item.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-amber-800">{formatCurrency(item.amount)}</span>
                    {severity ? <StatusBadge label={severity} tone={severity} /> : null}
                  </div>
                </div>
                <p className="mt-2 text-xs text-amber-700">{topFlag?.message}</p>
              </div>
            );
          })
        ) : (
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            No high-risk findings detected. Review the report for confirmation.
          </div>
        )}
      </CardContent>
    </Card>
  );
}