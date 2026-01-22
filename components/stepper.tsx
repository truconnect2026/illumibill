import { cn } from "@/lib/utils";

const steps = [
  "Extract text",
  "Parse items",
  "Detect issues",
  "Generate explanations"
];

export function Stepper({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, index) => {
        const isActive = index === activeIndex;
        const isComplete = index < activeIndex;
        return (
          <div key={step} className="flex items-center gap-3 text-sm">
            <div
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold",
                isComplete && "border-emerald-200 bg-emerald-50 text-emerald-700",
                isActive && "border-indigo-200 bg-indigo-50 text-indigo-700",
                !isActive && !isComplete && "border-slate-200 bg-white text-slate-500"
              )}
            >
              {index + 1}
            </div>
            <span className={cn("text-slate-500", isActive && "text-slate-900 font-medium")}>{step}</span>
          </div>
        );
      })}
    </div>
  );
}
