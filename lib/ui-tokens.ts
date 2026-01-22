import { cn } from "@/lib/utils";

export const layout = {
  container: "mx-auto w-full max-w-6xl px-6",
  page: "min-h-screen pb-16 pt-10",
  pageContent: "flex flex-col gap-10",
  section: "space-y-6",
  sectionTight: "space-y-4"
};

export const typography = {
  h1: "text-3xl font-semibold tracking-tight sm:text-4xl",
  h2: "text-2xl font-semibold tracking-tight",
  h3: "text-lg font-semibold",
  lead: "text-base text-[hsl(var(--muted-foreground))]",
  body: "text-sm text-[hsl(var(--muted-foreground))]",
  label: "text-xs uppercase tracking-[0.2em] text-slate-400",
  meta: "text-xs text-[hsl(var(--muted-foreground))]"
};

export const focusRing = cn(
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
  "focus-visible:ring-offset-2 ring-offset-background"
);