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
        <p className={typography.sectionTitle}>Category breakdown</p>
        <p className="text-[15px] font-semibold text-white">Totals with item count</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {totals.length ? (
          totals.map((row) => (
            <div
              key={row.category}
              className="flex items-center justify-between rounded-[18px] border border-white/10 bg-white/5 px-4 py-3"
            >
              <div>
                <p className="font-medium text-white">{categoryLabels[row.category]}</p>
                <p className="text-xs text-white/50">{row.count} items</p>
              </div>
              <p className="text-sm font-semibold tabular-nums text-white">{formatCurrency(row.total)}</p>
            </div>
          ))
        ) : (
          <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-6 text-center text-sm text-white/50">
            No categories detected yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
