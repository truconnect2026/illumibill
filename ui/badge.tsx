import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/60 bg-white/80 px-2.5 py-1 text-xs font-medium text-[hsl(var(--muted-foreground))]",
        className
      )}
      {...props}
    />
  );
}
