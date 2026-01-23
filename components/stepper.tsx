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
                isComplete && "border-emerald-400/50 bg-emerald-400/15 text-emerald-200",
                isActive && "border-sky-400/50 bg-sky-400/15 text-sky-200",
                !isActive && !isComplete && "border-white/15 bg-white/5 text-white/60"
              )}
            >
              {index + 1}
            </div>
            <span className={cn("text-white/60", isActive && "text-white font-medium")}>{step}</span>
          </div>
        );
      })}
    </div>
  );
}
