import { DocumentAnalysis, LineItem, Flag } from "@/lib/types";
import { demoBillText } from "@/lib/demo-bill";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.js";
import { createWorker } from "tesseract.js";

const benchmarks: Record<string, { typical: number; range?: [number, number]; source: string }> = {
  "facility fee": { typical: 350, range: [200, 600], source: "Reference estimate (MVP)" },
  "ekg": { typical: 120, range: [90, 180], source: "Reference estimate (MVP)" },
  "cbc": { typical: 85, range: [60, 140], source: "Reference estimate (MVP)" },
  "acetaminophen": { typical: 12, range: [4, 18], source: "Reference estimate (MVP)" },
  "ibuprofen": { typical: 10, range: [4, 16], source: "Reference estimate (MVP)" },
  "saline": { typical: 25, range: [12, 40], source: "Reference estimate (MVP)" },
  "office visit": { typical: 140, range: [110, 190], source: "Reference estimate (MVP)" },
  "lab": { typical: 95, range: [70, 150], source: "Reference estimate (MVP)" },
  "gauze": { typical: 15, range: [6, 25], source: "Reference estimate (MVP)" },
  "mri": { typical: 800, range: [500, 1200], source: "Reference estimate (MVP)" },
  "x-ray": { typical: 180, range: [120, 240], source: "Reference estimate (MVP)" },
  "ultrasound": { typical: 240, range: [160, 320], source: "Reference estimate (MVP)" },
  "ct": { typical: 650, range: [450, 900], source: "Reference estimate (MVP)" },
  "legal research": { typical: 250, range: [150, 350], source: "Reference estimate (MVP)" },
  "court filing": { typical: 90, range: [60, 150], source: "Reference estimate (MVP)" },
  "deposition": { typical: 500, range: [350, 900], source: "Reference estimate (MVP)" },
  "brief": { typical: 400, range: [250, 650], source: "Reference estimate (MVP)" },
  "consultation": { typical: 220, range: [150, 300], source: "Reference estimate (MVP)" },
  "transcription": { typical: 80, range: [50, 130], source: "Reference estimate (MVP)" },
  "copying": { typical: 25, range: [10, 50], source: "Reference estimate (MVP)" }
};

const categoryKeywords: Record<LineItem["category"], string[]> = {
  procedure: ["procedure", "surgery", "cpt", "treatment", "imaging", "mri", "x-ray", "ct", "ultrasound", "ekg", "anesthesia"],
  facility: ["facility", "room", "bed", "hospital"],
  pharmacy: ["pharmacy", "medication", "drug", "acetaminophen", "ibuprofen"],
  lab: ["lab", "cbc", "panel", "blood", "urine"],
  supplies: ["supplies", "gauze", "saline", "syringe", "bandage"],
  legal_time: ["hr", "hours", "@", "billable"],
  legal_fee: ["filing", "court", "deposition", "brief", "research"],
  tax: ["tax"],
  labor: ["labor", "service"],
  parts: ["parts", "replacement"],
  misc: ["misc", "other", "fee"]
};

const currencyKeywords = /(amount|total|charge|charges|fee|cost|price|balance|due|paid|payment)/i;

function detectDocType(text: string): DocumentAnalysis["docType"] {
  const lower = text.toLowerCase();
  if (lower.includes("cpt") || lower.includes("patient") || lower.includes("facility")) {
    return "medical";
  }
  if (lower.includes("invoice") || lower.includes("court") || lower.includes("law")) {
    return "legal";
  }
  return "other";
}

function parseCurrencyToken(token: string) {
  const normalized = token.replace(/\s/g, "");
  const isNegative = normalized.startsWith("(") && normalized.endsWith(")") || normalized.startsWith("-");
  const cleaned = normalized.replace(/[()$]/g, "").replace(/,/g, "");
  const value = Number(cleaned);
  if (Number.isNaN(value)) return null;
  return isNegative ? -Math.abs(value) : value;
}

function extractAmounts(line: string): number[] {
  const matches = line.match(/\(?-?\$?\d[\d,]*(?:\.\d{2})?\)?/g);
  if (!matches) return [];
  return matches
    .map((token) => token.trim())
    .filter((token) => {
      const hasSymbol = token.includes("$");
      const hasDecimal = token.includes(".");
      const hasComma = token.includes(",");
      const isParen = token.startsWith("(") && token.endsWith(")");
      const isNegative = token.startsWith("-");
      if (hasSymbol || hasDecimal || hasComma || isParen || isNegative) return true;
      return currencyKeywords.test(line);
    })
    .map((token) => parseCurrencyToken(token))
    .filter((value): value is number => value !== null && !Number.isNaN(value));
}

function inferCategory(description: string): LineItem["category"] {
  const lower = description.toLowerCase();
  const match = (Object.keys(categoryKeywords) as LineItem["category"][]).find((category) =>
    categoryKeywords[category].some((keyword) => lower.includes(keyword))
  );
  return match || "misc";
}

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
}

function getBenchmark(description: string) {
  const lower = description.toLowerCase();
  const key = Object.keys(benchmarks).find((candidate) => lower.includes(candidate));
  return key ? benchmarks[key] : undefined;
}

function buildExplanation(item: LineItem, flags: Flag[]): string {
  const sentences: string[] = [];
  if (item.category === "legal_time" && item.unitPrice) {
    sentences.push(`Likely legal time billed at $${item.unitPrice.toFixed(2)}/hr.`);
  } else if (item.category === "facility") {
    sentences.push("Facility or administrative charge to cover room and hospital operations.");
  } else if (item.category === "pharmacy") {
    sentences.push("Medication or pharmacy dispensed item.");
  } else if (item.category === "lab") {
    sentences.push("Lab or diagnostic testing line item.");
  } else if (item.category === "procedure") {
    sentences.push("Clinical service or procedure charge.");
  } else if (item.category === "legal_fee") {
    sentences.push("Legal fee or filing-related cost.");
  } else {
    sentences.push("Service or fee line item from the invoice.");
  }

  if (flags.length > 0) {
    sentences.push("Flagged for review based on pricing or duplication signals.");
  } else {
    sentences.push("No immediate pricing or duplication signals detected.");
  }

  sentences.push("Ask billing for itemized detail, codes, and any available adjustments.");
  return sentences.join(" ");
}

function isSummaryLine(line: string) {
  const lower = line.toLowerCase();
  if (lower.includes("subtotal") || lower.includes("balance due") || lower.includes("amount due") || lower.includes("grand total")) {
    return true;
  }
  return /^total\b/.test(lower);
}

function isAmountOnlyLine(line: string) {
  const stripped = line.replace(/[0-9$.,()\-\s]/g, "");
  if (stripped && !/^amount$/i.test(stripped)) {
    return false;
  }
  return extractAmounts(line).length > 0;
}

function detectFlags(items: LineItem[]): LineItem[] {
  const normalizedMap = new Map<string, LineItem[]>();
  items.forEach((item) => {
    const key = `${normalize(item.description)}-${item.amount}`;
    const list = normalizedMap.get(key) || [];
    list.push(item);
    normalizedMap.set(key, list);
  });

  const amounts = items.map((item) => item.amount).sort((a, b) => a - b);
  const median = amounts.length ? amounts[Math.floor(amounts.length / 2)] : 0;

  return items.map((item) => {
    const flags: Flag[] = [];
    const duplicates = normalizedMap.get(`${normalize(item.description)}-${item.amount}`) || [];
    if (duplicates.length > 1) {
      flags.push({ type: "duplicate", severity: "high", message: "Likely duplicate charge." });
    }
    if (median && item.amount > median * 4) {
      flags.push({ type: "outlier_high", severity: "med", message: "Charge is far above typical line item size." });
    }
    if (item.category === "legal_time" && item.unitPrice && item.unitPrice > 450) {
      flags.push({ type: "rate_high", severity: "med", message: "Hourly rate exceeds common benchmark." });
    }
    const keywords = ["acetaminophen", "tylenol", "ibuprofen", "saline", "gauze", "facility fee", "misc supplies"];
    if (keywords.some((keyword) => item.description.toLowerCase().includes(keyword))) {
      flags.push({ type: "common_overcharge", severity: "low", message: "Commonly marked up item." });
    }
    if (item.description.length < 6) {
      flags.push({ type: "unclear", severity: "low", message: "Description is too short or unclear." });
    }
    if (item.qty && item.qty > 10) {
      flags.push({ type: "suspicious_qty", severity: "med", message: "High quantity for a single line item." });
    }
    const benchmark = getBenchmark(item.description);
    return {
      ...item,
      flags,
      benchmark: benchmark ? { typical: benchmark.typical, range: benchmark.range, source: benchmark.source } : undefined,
      explanation: buildExplanation(item, flags)
    };
  });
}

function parseLineItems(text: string): LineItem[] {
  const rawLines = text
    .replace(/\r/g, "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const items: LineItem[] = [];

  const lines: string[] = [];
  for (let i = 0; i < rawLines.length; i += 1) {
    const line = rawLines[i];
    const next = rawLines[i + 1];
    if (next && extractAmounts(line).length === 0 && isAmountOnlyLine(next)) {
      lines.push(`${line} ${next}`);
      i += 1;
    } else {
      lines.push(line);
    }
  }

  lines.forEach((line) => {
    if (isSummaryLine(line)) return;

    const amounts = extractAmounts(line);
    if (amounts.length === 0) return;

    const amount = amounts[amounts.length - 1];
    const description = line.replace(/\(?-?\$?\d[\d,]*(?:\.\d{2})?\)?/g, "").replace(/\s{2,}/g, " ").trim();
    const codeMatch = line.match(/\b\d{5}\b|\b[A-Z]\d{4}\b/);
    const rateMatch = line.match(/(?:@\s*\$?(\d+(?:\.\d{2})?)\/?hr)|\$?(\d+(?:\.\d{2})?)\/?hr/i);
    const qtyMatch = line.match(/(\d+(?:\.\d+)?)\s*(?:x|qty|quantity|hours|hrs|h)\b/i);

    const qty = qtyMatch ? Number(qtyMatch[1]) : undefined;
    const unitPrice = rateMatch ? Number(rateMatch[1] || rateMatch[2]) : undefined;

    items.push({
      index: items.length + 1,
      code: codeMatch?.[0],
      description: description || line,
      qty,
      unitPrice,
      amount,
      category: inferCategory(line),
      flags: [],
      explanation: ""
    });
  });

  return items;
}

export async function extractTextFromPdf(file: File) {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  let text = "";
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => ("str" in item ? item.str : "")).join(" ");
    text += `${pageText}\n`;
  }
  return text;
}

export async function extractTextFromImage(file: File) {
  const worker = await createWorker("eng");
  const buffer = await file.arrayBuffer();
  const { data } = await worker.recognize(Buffer.from(buffer));
  await worker.terminate();
  return data.text || "";
}

export async function analyzeDocument(text: string): Promise<DocumentAnalysis> {
  const lineItems = detectFlags(parseLineItems(text));
  const total = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const flaggedCount = lineItems.filter((item) => item.flags.length > 0).length;
  const severityWeights = { low: 1, med: 2, high: 3 };
  const severityScore = lineItems.reduce((sum, item) => {
    if (!item.flags.length) return sum;
    const maxSeverity = Math.max(...item.flags.map((flag) => severityWeights[flag.severity]));
    return sum + maxSeverity;
  }, 0);
  const severityRatio = lineItems.length ? severityScore / (lineItems.length * 3) : 0;
  const flaggedRatio = lineItems.length ? flaggedCount / lineItems.length : 0;
  const outlierRatio = lineItems.length
    ? lineItems.filter((item) => item.flags.some((flag) => flag.type === "outlier_high")).length / lineItems.length
    : 0;
  const duplicateRatio = lineItems.length
    ? lineItems.filter((item) => item.flags.some((flag) => flag.type === "duplicate")).length / lineItems.length
    : 0;
  const riskScore = Math.min(
    100,
    Math.round((severityRatio * 0.45 + flaggedRatio * 0.25 + outlierRatio * 0.2 + duplicateRatio * 0.1) * 100)
  );

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    docType: detectDocType(text),
    lineItems,
    summary: {
      total,
      flaggedCount,
      riskScore,
      estimatedOverpayRange: flaggedCount ? [Math.round(total * 0.06), Math.round(total * 0.2)] : undefined
    }
  };
}

export async function analyzeDemoBill() {
  return analyzeDocument(demoBillText);
}
