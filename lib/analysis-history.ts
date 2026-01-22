import { DocumentAnalysis } from "@/lib/types";

const HISTORY_KEY = "illumibill-history";
const LAST_ANALYSIS_KEY = "illumibill-last-analysis";
const MAX_HISTORY = 8;

function safeParse(value: string | null): DocumentAnalysis[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as DocumentAnalysis[]) : [];
  } catch {
    return [];
  }
}

export function getHistory(): DocumentAnalysis[] {
  if (typeof window === "undefined") return [];
  return safeParse(localStorage.getItem(HISTORY_KEY));
}

export function saveHistory(items: DocumentAnalysis[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, MAX_HISTORY)));
}

export function addToHistory(analysis: DocumentAnalysis) {
  if (typeof window === "undefined") return;
  const history = getHistory();
  const filtered = history.filter((item) => item.id !== analysis.id);
  const next = [analysis, ...filtered].slice(0, MAX_HISTORY);
  saveHistory(next);
  localStorage.setItem(LAST_ANALYSIS_KEY, JSON.stringify(analysis));
}

export function getAnalysisFromHistory(id: string) {
  return getHistory().find((item) => item.id === id) || null;
}

export function getLastAnalysis() {
  if (typeof window === "undefined") return null;
  try {
    const cached = localStorage.getItem(LAST_ANALYSIS_KEY);
    return cached ? (JSON.parse(cached) as DocumentAnalysis) : null;
  } catch {
    return null;
  }
}

export function clearHistory() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
  localStorage.removeItem(LAST_ANALYSIS_KEY);
}
