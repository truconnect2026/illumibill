import { Button } from "@/ui/button";
import { Badge } from "@/ui/badge";
import { cn } from "@/lib/utils";
import { focusRing, typography } from "@/lib/ui-tokens";

export type FiltersState = {
  flaggedOnly: boolean;
  severity: "all" | "low" | "med" | "high";
  category: string;
  sort: "amount_desc" | "severity" | "original";
};

export function FiltersBar({
  filters,
  categories,
  totalCount,
  filteredCount,
  onChange,
  onReset
}: {
  filters: FiltersState;
  categories: { value: string; label: string }[];
  totalCount: number;
  filteredCount: number;
  onChange: (next: FiltersState) => void;
  onReset: () => void;
}) {
  return (
    <div className="glass-card flex flex-col gap-3 rounded-[24px] px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={filters.flaggedOnly ? "default" : "outline"}
            size="sm"
            onClick={() => onChange({ ...filters, flaggedOnly: !filters.flaggedOnly })}
            className={cn("h-8 px-4 text-xs", filters.flaggedOnly && "glow-shadow")}
          >
            Flagged only
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className={typography.label}>Severity</label>
              <select
                aria-label="Filter by severity"
                value={filters.severity}
                onChange={(event) => onChange({ ...filters, severity: event.target.value as FiltersState["severity"] })}
                className={cn(
                  "rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70",
                  "focus:border-white/30",
                  focusRing
                )}
              >
                <option value="all">All</option>
                <option value="high">High</option>
                <option value="med">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className={typography.label}>Category</label>
              <select
                aria-label="Filter by category"
                value={filters.category}
                onChange={(event) => onChange({ ...filters, category: event.target.value })}
                className={cn(
                  "rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70",
                  "focus:border-white/30",
                  focusRing
                )}
              >
                <option value="all">All</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className={typography.label}>Sort</label>
              <select
                aria-label="Sort line items"
                value={filters.sort}
                onChange={(event) => onChange({ ...filters, sort: event.target.value as FiltersState["sort"] })}
                className={cn(
                  "rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70",
                  "focus:border-white/30",
                  focusRing
                )}
              >
                <option value="severity">Severity</option>
                <option value="amount_desc">Amount (high to low)</option>
                <option value="original">Original order</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-white/10 bg-white/10 text-white/70">
            Showing {filteredCount} of {totalCount}
          </Badge>
          <Button variant="ghost" size="sm" onClick={onReset}>
            Reset filters
          </Button>
        </div>
      </div>
    </div>
  );
}
