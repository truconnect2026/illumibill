import { Badge } from "@/ui/badge";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  low: "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
  med: "border-amber-400/40 bg-amber-400/15 text-amber-200",
  high: "border-rose-400/40 bg-rose-400/15 text-rose-200"
};

export function StatusBadge({ label, tone }: { label: string; tone: "low" | "med" | "high" }) {
  return <Badge className={cn("capitalize", statusStyles[tone])}>{label}</Badge>;
}
