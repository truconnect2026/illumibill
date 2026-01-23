import { cn } from "@/lib/utils";

export const layout = {
  container: "mx-auto w-full max-w-6xl px-6",
  page: "min-h-screen pb-16 pt-10",
  pageContent: "flex flex-col gap-10",
  section: "space-y-6",
  sectionTight: "space-y-4"
};

export const typography = {
  h1: "text-[40px] font-semibold tracking-tight leading-[1.08] sm:text-[44px]",
  h2: "text-[26px] font-semibold tracking-tight sm:text-[28px]",
  h3: "text-[18px] font-semibold",
  sectionTitle: "text-[13px] uppercase tracking-[0.22em] text-slate-400",
  lead: "text-[15px] leading-7 text-[hsl(var(--muted-foreground))]",
  body: "text-[15px] leading-6 text-[hsl(var(--muted-foreground))]",
  label: "text-[12px] uppercase tracking-[0.2em] text-slate-400",
  meta: "text-xs text-[hsl(var(--muted-foreground))]"
};

export const surfaces = {
  page: "surface-page",
  canvas: "surface-canvas",
  band: "surface-band",
  panel: "surface-canvas",
  card: "surface-card",
  interactive: "surface-interactive"
};

export const dividers = {
  strong: "divider-strong"
};

export const cardStyles = {
  header: "card-header"
};

export const cta = {
  primary: "h-12 px-6 text-base font-semibold shadow-soft-lg accent-glow hover:-translate-y-0.5 hover:shadow-soft-lg",
  secondary: "h-12 px-6 text-base font-semibold border border-[hsl(var(--surface-border-strong))] bg-white/70 text-slate-700 hover:bg-white"
};

export const accentGlow = "accent-glow";

export const focusRing = cn(
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
  "focus-visible:ring-offset-2 ring-offset-background"
);
