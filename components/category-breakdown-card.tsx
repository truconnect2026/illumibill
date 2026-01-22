import { Card, CardContent, CardHeader } from "@/ui/card";
import { LineItem } from "@/lib/types";
import { categoryLabels, formatCurrency } from "@/lib/analysis-utils";
import { typography } from "@/lib/ui-tokens";

export function CategoryBreakdownCard({ items }: { items: LineItem[] }) {
  const totals = Object.entries(
    items.reduce<Record<string, { total: number; count: number }>>((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = { total: 0, count: 0 };
      }
      acc[item.category].total += item.amount;
      acc[item.category].count += 1;
      return acc;
    }, {})
  )
    .map(([category, data]) => ({
      category: category as LineItem["category"],
      total: data.total,
      count: data.count
    }))
    .sort((a, b) => b.total - a.total);

  return (
    <Card className="print-card">
      <CardHeader>
        <p className={typography.h3}>Category breakdown</p>
        <p className={typography.meta}>Totals by category with item count.</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {totals.length ? (
          totals.map((row) => (
            <div
              key={row.category}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/70 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-900">{categoryLabels[row.category]}</p>
                <p className="text-xs text-slate-500">{row.count} items</p>
              </div>
              <p className="text-sm font-semibold tabular-nums text-slate-900">{formatCurrency(row.total)}</p>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            No categories detected yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
}