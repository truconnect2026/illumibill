export type Flag = {
  type:
    | "duplicate"
    | "outlier_high"
    | "suspicious_qty"
    | "possible_unbundling"
    | "unclear"
    | "rate_high"
    | "common_overcharge";
  severity: "low" | "med" | "high";
  message: string;
};

export type LineItem = {
  index: number;
  code?: string;
  description: string;
  qty?: number;
  unitPrice?: number;
  amount: number;
  category:
    | "procedure"
    | "facility"
    | "pharmacy"
    | "lab"
    | "supplies"
    | "legal_time"
    | "legal_fee"
    | "tax"
    | "labor"
    | "parts"
    | "misc";
  flags: Flag[];
  explanation: string;
  benchmark?: { typical?: number; range?: [number, number]; source?: string };
};

export type DocumentAnalysis = {
  id: string;
  createdAt: string;
  docType: "medical" | "legal" | "other";
  lineItems: LineItem[];
  summary: {
    total: number;
    flaggedCount: number;
    riskScore: number;
    estimatedOverpayRange?: [number, number];
  };
};

export type Entitlement = {
  customerId: string;
  email: string;
  credits: number;
  subscriptionActive: boolean;
  updatedAt: string;
};
