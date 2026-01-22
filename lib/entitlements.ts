import fs from "fs";
import path from "path";
import { Entitlement } from "@/lib/types";

const entitlementPath = path.join(process.cwd(), "data", "entitlements.json");

function readStore(): Record<string, Entitlement> {
  if (!fs.existsSync(entitlementPath)) {
    fs.writeFileSync(entitlementPath, "{}", "utf-8");
  }
  const raw = fs.readFileSync(entitlementPath, "utf-8");
  return JSON.parse(raw || "{}") as Record<string, Entitlement>;
}

function writeStore(store: Record<string, Entitlement>) {
  fs.writeFileSync(entitlementPath, JSON.stringify(store, null, 2));
}

export function getEntitlementByEmail(email: string): Entitlement | null {
  const store = readStore();
  const entry = Object.values(store).find((item) => item.email.toLowerCase() === email.toLowerCase());
  return entry || null;
}

export function upsertEntitlement(entitlement: Entitlement) {
  const store = readStore();
  store[entitlement.customerId] = entitlement;
  writeStore(store);
}

export function addCredits(customerId: string, email: string, creditsToAdd: number) {
  const store = readStore();
  const current = store[customerId];
  const next: Entitlement = {
    customerId,
    email,
    credits: (current?.credits || 0) + creditsToAdd,
    subscriptionActive: current?.subscriptionActive || false,
    updatedAt: new Date().toISOString()
  };
  store[customerId] = next;
  writeStore(store);
  return next;
}

export function setSubscriptionStatus(customerId: string, email: string, active: boolean) {
  const store = readStore();
  const current = store[customerId];
  const next: Entitlement = {
    customerId,
    email,
    credits: current?.credits || 0,
    subscriptionActive: active,
    updatedAt: new Date().toISOString()
  };
  store[customerId] = next;
  writeStore(store);
  return next;
}

export function decrementCreditsByEmail(email: string): Entitlement | null {
  const store = readStore();
  const entry = Object.values(store).find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!entry) {
    return null;
  }
  const next: Entitlement = {
    ...entry,
    credits: Math.max(0, entry.credits - 1),
    updatedAt: new Date().toISOString()
  };
  store[entry.customerId] = next;
  writeStore(store);
  return next;
}
