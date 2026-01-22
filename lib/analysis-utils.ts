import { LineItem } from "@/lib/types";

export const categoryLabels: Record<LineItem["category"], string> = {
  procedure: "Procedure",
  facility: "Facility",
  pharmacy: "Pharmacy",
  lab: "Lab",
  supplies: "Supplies",
  legal_time: "Legal time",
  legal_fee: "Legal fee",
  tax: "Tax",
  labor: "Labor",
  parts: "Parts",
  misc: "Misc"
};

const currencyFormatter = new Intl.NumberFormat(undefined, {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

const severityRankings = { low: 1, med: 2, high: 3 } as const;

export function getItemSeverity(item: LineItem) {
  if (!item.flags.length) return null;
  return item.flags.reduce<"low" | "med" | "high">((current, flag) => {
    return severityRankings[flag.severity] > severityRankings[current] ? flag.severity : current;
  }, item.flags[0].severity);
}

export function getSeverityRank(severity: "low" | "med" | "high" | null) {
  if (!severity) return 0;
  return severityRankings[severity] ?? 0;
}
