import { cn } from "@/lib/utils";

export const layout = {
  container: "mx-auto w-full max-w-6xl px-6",
  page: "min-h-screen pb-16 pt-10",
  pageContent: "flex flex-col gap-10",
  section: "space-y-6",
  sectionTight: "space-y-4"
};

export const typography = {
  h1: "text-[42px] font-semibold tracking-tight leading-[1.05] sm:text-[48px]",
  h2: "text-[24px] font-semibold tracking-tight sm:text-[28px]",
  h3: "text-[18px] font-semibold",
  sectionTitle: "text-[12px] uppercase tracking-[0.28em] text-slate-400/80",
  lead: "text-[15px] leading-7 text-[hsl(var(--muted-foreground))]",
  body: "text-[15px] leading-6 text-[hsl(var(--muted-foreground))]",
  label: "text-[11px] uppercase tracking-[0.28em] text-slate-400/80",
  meta: "text-xs text-[hsl(var(--muted-foreground))]"
};

export const surfaces = {
  page: "bg-page-dark",
  canvas: "surface-canvas",
  band: "surface-band",
  panel: "surface-canvas",
  card: "glass-card",
  interactive: "glass-card-hover"
};

export const dividers = {
  strong: "divider-strong",
  dark: "divider-dark"
};

export const cardStyles = {
  header: "card-header"
};

export const cta = {
  primary: "h-12 px-6 text-base font-semibold rounded-full neon-gradient glow-shadow hover:-translate-y-0.5",
  secondary: "h-12 px-6 text-base font-semibold rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
};

export const bgPageDark = "bg-page-dark";
export const glassCard = "glass-card";
export const glassCardHover = "glass-card-hover";
export const neonGradient = "neon-gradient";
export const glowShadow = "glow-shadow";
export const mutedText = "text-[hsl(var(--muted-foreground))]";
export const dividerDark = "divider-dark";

export const accentGlow = "accent-glow";

export const focusRing = cn(
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
  "focus-visible:ring-offset-2 ring-offset-background"
);
