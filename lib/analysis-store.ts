import { DocumentAnalysis } from "@/lib/types";

declare global {
  // eslint-disable-next-line no-var
  var analysisStore: Map<string, DocumentAnalysis> | undefined;
}

export const analysisStore = globalThis.analysisStore ?? new Map<string, DocumentAnalysis>();

if (!globalThis.analysisStore) {
  globalThis.analysisStore = analysisStore;
}

export function saveAnalysis(analysis: DocumentAnalysis) {
  analysisStore.set(analysis.id, analysis);
}

export function getAnalysis(id: string) {
  return analysisStore.get(id) || null;
}
