import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PrintStyles({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("print-root", className)}>{children}</div>;
}