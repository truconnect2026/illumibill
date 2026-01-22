import { AccordionContent, AccordionItem, AccordionTrigger } from "@/ui/accordion";
import { Badge } from "@/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { LineItem } from "@/lib/types";
import { categoryLabels, formatCurrency, getItemSeverity } from "@/lib/analysis-utils";

export function LineItemRow({ item }: { item: LineItem }) {
  const severity = getItemSeverity(item);
  const amountLabel = formatCurrency(item.amount);

  return (
    <AccordionItem value={String(item.index)} className="print-avoid border-slate-200/70">
      <AccordionTrigger className="py-4">
        <div className="grid w-full gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">{item.description}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              {item.code ? <Badge className="border-slate-200 bg-white text-slate-600">{item.code}</Badge> : null}
              <Badge className="border-slate-200 bg-slate-50 text-slate-600">{categoryLabels[item.category]}</Badge>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 sm:min-w-[140px]">
            <span className="text-sm font-semibold tabular-nums text-slate-900">{amountLabel}</span>
            {severity ? (
              <StatusBadge label={severity} tone={severity} />
            ) : (
              <Badge className="border-emerald-100 bg-emerald-50 text-emerald-700">Clear</Badge>
            )}
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-4 border-t border-slate-100 pt-4 text-xs text-slate-600">
          <div className="grid gap-3 rounded-xl border border-slate-200 bg-white/80 p-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Category</p>
              <p className="mt-1 text-sm text-slate-800">{categoryLabels[item.category]}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Amount</p>
              <p className="mt-1 text-sm text-slate-800">{amountLabel}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Code</p>
              <p className="mt-1 text-sm text-slate-800">{item.code || "Not provided"}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Quantity</p>
              <p className="mt-1 text-sm text-slate-800">{item.qty ?? "Not listed"}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Unit price</p>
              <p className="mt-1 text-sm text-slate-800">
                {typeof item.unitPrice === "number" ? formatCurrency(item.unitPrice) : "Not listed"}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Index</p>
              <p className="mt-1 text-sm text-slate-800">#{item.index}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700">Explanation</p>
            <p className="mt-2 text-xs text-slate-500">{item.explanation}</p>
          </div>

          {item.flags.length ? (
            <div>
              <p className="text-xs font-semibold text-slate-700">Why flagged</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
                {item.flags.map((flag) => (
                  <li key={flag.message}>{flag.message}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {item.benchmark ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              <p className="font-semibold text-slate-700">Benchmark</p>
              <p>
                Typical: {item.benchmark.typical ? formatCurrency(item.benchmark.typical) : "Not listed"}
                {item.benchmark.range
                  ? ` | Range ${formatCurrency(item.benchmark.range[0])}-${formatCurrency(item.benchmark.range[1])}`
                  : ""}
              </p>
              <p className="text-[11px] text-slate-400">{item.benchmark.source}</p>
            </div>
          ) : null}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}