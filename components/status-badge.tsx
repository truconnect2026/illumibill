import { Badge } from "@/ui/badge";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  low: "border-emerald-100 bg-emerald-50 text-emerald-700",
  med: "border-amber-100 bg-amber-50 text-amber-700",
  high: "border-rose-100 bg-rose-50 text-rose-700"
};

export function StatusBadge({ label, tone }: { label: string; tone: "low" | "med" | "high" }) {
  return <Badge className={cn("capitalize", statusStyles[tone])}>{label}</Badge>;
}
