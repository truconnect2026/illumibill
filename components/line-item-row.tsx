import { AccordionContent, AccordionItem, AccordionTrigger } from "@/ui/accordion";
import { Badge } from "@/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { LineItem } from "@/lib/types";
import { categoryLabels, formatCurrency, getItemSeverity } from "@/lib/analysis-utils";
import { surfaces } from "@/lib/ui-tokens";

const severityBar: Record<string, string> = {
  high: "bg-rose-400/70",
  med: "bg-amber-400/70",
  low: "bg-emerald-400/70",
  none: "bg-white/30"
};

export function LineItemRow({ item }: { item: LineItem }) {
  const severity = getItemSeverity(item);
  const amountLabel = formatCurrency(item.amount);
  const barTone = severity ? severityBar[severity] : severityBar.none;

  return (
    <AccordionItem value={String(item.index)} className={"print-avoid relative overflow-hidden " + surfaces.interactive}>
      <span className={`absolute left-0 top-0 h-full w-[3px] ${barTone}`} />
      <span className={`absolute left-3 top-6 h-2 w-2 rounded-full ${barTone}`} />
      <AccordionTrigger className="py-4">
        <div className="grid w-full gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-white">{item.description}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
              {item.code ? (
                <Badge className="border-white/20 bg-white/10 text-white/70 font-mono">{item.code}</Badge>
              ) : null}
              <Badge className="border-white/15 bg-white/5 text-white/70">{categoryLabels[item.category]}</Badge>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 sm:min-w-[140px]">
            <span className="text-sm font-semibold tabular-nums text-white">{amountLabel}</span>
            {severity ? (
              <StatusBadge label={severity} tone={severity} />
            ) : (
              <Badge className="border-emerald-400/40 bg-emerald-400/15 text-emerald-200">Clear</Badge>
            )}
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-4 border-t border-white/10 pt-4 text-xs text-white/60">
          <div className="grid gap-3 rounded-[18px] border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Category</p>
              <p className="mt-1 text-sm text-white">{categoryLabels[item.category]}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Amount</p>
              <p className="mt-1 text-sm text-white">{amountLabel}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Code</p>
              <p className="mt-1 text-sm text-white font-mono">{item.code || "Not provided"}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Quantity</p>
              <p className="mt-1 text-sm text-white">{item.qty ?? "Not listed"}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Unit price</p>
              <p className="mt-1 text-sm text-white">
                {typeof item.unitPrice === "number" ? formatCurrency(item.unitPrice) : "Not listed"}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Index</p>
              <p className="mt-1 text-sm text-white">#{item.index}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-white">Explanation</p>
            <p className="mt-2 text-xs text-white/60">{item.explanation}</p>
          </div>

          {item.flags.length ? (
            <div>
              <p className="text-xs font-semibold text-white">Why flagged</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-white/60">
                {item.flags.map((flag) => (
                  <li key={flag.message}>{flag.message}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {item.benchmark ? (
            <div className="rounded-[14px] border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
              <p className="font-semibold text-white">Benchmark</p>
              <p>
                Typical: {item.benchmark.typical ? formatCurrency(item.benchmark.typical) : "Not listed"}
                {item.benchmark.range
                  ? ` | Range ${formatCurrency(item.benchmark.range[0])}-${formatCurrency(item.benchmark.range[1])}`
                  : ""}
              </p>
              <p className="text-[11px] text-white/40">{item.benchmark.source}</p>
            </div>
          ) : null}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
