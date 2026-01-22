"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { UploadCard } from "@/components/upload-card";
import { Stepper } from "@/components/stepper";
import { UpgradeDialog } from "@/components/upgrade-dialog";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Skeleton } from "@/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useToast } from "@/ui/toast";
import { addToHistory, clearHistory, getHistory } from "@/lib/analysis-history";
import { formatCurrency, formatDate, formatTime } from "@/lib/analysis-utils";
import { DocumentAnalysis } from "@/lib/types";

const FREE_LIMIT = 1;
const PENDING_TOAST_KEY = "illumibill-pending-toast";

type EntitlementState = {
  credits: number;
  subscriptionActive: boolean;
};

type AnalysisError = {
  message: string;
  fallback?: string;
};

export default function AppPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState("");
  const [showText, setShowText] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(0);
  const [entitlement, setEntitlement] = useState<EntitlementState>({ credits: 0, subscriptionActive: false });
  const [email, setEmail] = useState("");
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [freeUsed, setFreeUsed] = useState(0);
  const [analysisError, setAnalysisError] = useState<AnalysisError | null>(null);
  const [history, setHistory] = useState<DocumentAnalysis[]>([]);
  const [confirmClear, setConfirmClear] = useState(false);
  const demoTriggered = useRef(false);
  const inputReady = Boolean(selectedFile || textInput.trim());

  const freeRemaining = Math.max(0, FREE_LIMIT - freeUsed);
  const hasEntitlement = freeRemaining > 0 || entitlement.credits > 0 || entitlement.subscriptionActive;
  const disableAnalyze = processing || !inputReady;

  useEffect(() => {
    const savedEmail = localStorage.getItem("illumibill-email");
    setFreeUsed(Number(localStorage.getItem("illumibill-free-used") || "0"));
    setHistory(getHistory());
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  useEffect(() => {
    if (!email) return;
    fetch(`/api/entitlements?email=${encodeURIComponent(email)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.entitlement) {
          setEntitlement({
            credits: data.entitlement.credits,
            subscriptionActive: data.entitlement.subscriptionActive
          });
        }
      })
      .catch(() => null);
  }, [email]);

  useEffect(() => {
    if (searchParams.get("demo") === "1" && !demoTriggered.current) {
      demoTriggered.current = true;
      handleDemo();
    }
  }, [searchParams]);

  const startProgress = () => {
    setStep(0);
    return window.setInterval(() => {
      setStep((prev) => Math.min(prev + 1, 3));
    }, 500);
  };

  const updateUsage = async () => {
    if (entitlement.subscriptionActive) return;
    if (entitlement.credits > 0 && email) {
      const res = await fetch("/api/entitlements/use", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (data.entitlement) {
        setEntitlement({
          credits: data.entitlement.credits,
          subscriptionActive: data.entitlement.subscriptionActive
        });
      }
      return;
    }
    const nextUsed = freeUsed + 1;
    localStorage.setItem("illumibill-free-used", String(nextUsed));
    setFreeUsed(nextUsed);
  };

  const pushToResults = (analysis: DocumentAnalysis) => {
    addToHistory(analysis);
    setHistory(getHistory());
    localStorage.setItem(
      PENDING_TOAST_KEY,
      JSON.stringify({ title: "Analysis complete", description: "Your report is ready to review." })
    );
    router.push(`/app/results?id=${analysis.id}`);
  };

  const handleDemo = async () => {
    if (processing) return;
    setProcessing(true);
    setAnalysisError(null);
    const interval = startProgress();
    const formData = new FormData();
    formData.append("demo", "true");

    try {
      const response = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await response.json();
      if (response.ok && data.analysis?.id) {
        pushToResults(data.analysis);
      } else {
        setAnalysisError({ message: data.error || "Unable to load demo analysis.", fallback: data.fallback });
        toast({ title: "Demo failed", description: data.error || "Unable to load demo analysis." });
      }
    } catch {
      setAnalysisError({
        message: "Demo analysis failed to load.",
        fallback: "Check your connection or try again in a moment."
      });
      toast({ title: "Demo failed", description: "Check your connection or try again." });
    } finally {
      clearInterval(interval);
      setProcessing(false);
    }
  };

  const handleAnalyze = async () => {
    if (!hasEntitlement) {
      setShowUpgrade(true);
      return;
    }

    if (!selectedFile && !textInput.trim()) {
      toast({ title: "Add a bill", description: "Upload a file or paste itemized text." });
      return;
    }

    setProcessing(true);
    setAnalysisError(null);
    const interval = startProgress();
    const formData = new FormData();

    if (selectedFile) {
      formData.append("file", selectedFile);
    } else if (textInput.trim()) {
      formData.append("text", textInput.trim());
    }

    try {
      const response = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await response.json();
      if (response.ok && data.analysis?.id) {
        await updateUsage();
        pushToResults(data.analysis);
      } else {
        setAnalysisError({ message: data.error || "Unable to analyze.", fallback: data.fallback });
        toast({ title: "Analysis failed", description: data.error || "Unable to analyze." });
      }
    } catch {
      setAnalysisError({
        message: "We couldn't analyze that file.",
        fallback: "Paste the itemized text or try the demo bill instead."
      });
      toast({ title: "Analysis failed", description: "Check your connection or try again." });
    } finally {
      clearInterval(interval);
      setProcessing(false);
    }
  };

  const handleCheckout = async (mode: "payment" | "subscription") => {
    if (!email) {
      toast({ title: "Add your email", description: "Enter an email to attach your credits." });
      return;
    }
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, email })
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
    setConfirmClear(false);
    toast({ title: "History cleared", description: "Local analysis history removed." });
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 pb-16 pt-10">
      <nav className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-lg font-semibold">
          IllumiBill
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/app">New analysis</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/billing">Billing</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/privacy">Privacy</Link>
          </Button>
          <Button size="sm" onClick={() => handleCheckout("subscription")}>Upgrade</Button>
        </div>
      </nav>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <UploadCard
          onFileSelect={(file) => {
            setAnalysisError(null);
            setSelectedFile(file);
          }}
          onAnalyze={handleAnalyze}
          onDemo={handleDemo}
          disableAnalyze={disableAnalyze}
          processing={processing}
          selectedFile={selectedFile}
          onClear={() => {
            setAnalysisError(null);
            setSelectedFile(null);
          }}
          onToggleText={() => setShowText((prev) => !prev)}
          showText={showText}
          textValue={textInput}
          onTextChange={(value) => {
            setAnalysisError(null);
            setTextInput(value);
          }}
          errorMessage={analysisError?.message}
          fallbackMessage={analysisError?.fallback}
        />

        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
                <p className="mt-2 text-sm text-slate-600">
                  Free remaining: <span className="font-semibold text-slate-900">{freeRemaining}</span>
                </p>
                <p className="text-sm text-slate-600">
                  Credits: <span className="font-semibold text-slate-900">{entitlement.credits}</span>
                </p>
                <p className="text-sm text-slate-600">
                  Pro: <span className="font-semibold text-slate-900">{entitlement.subscriptionActive ? "Active" : "Inactive"}</span>
                </p>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-slate-400">Billing email</label>
                <input
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    localStorage.setItem("illumibill-email", event.target.value);
                  }}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                />
              </div>
              <Button variant="outline" size="sm" onClick={() => handleCheckout("payment")}>Buy 5 analyses</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Recent analyses</p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">Stored locally in this browser.</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setConfirmClear(true)} disabled={!history.length}>
                  Clear history
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {history.length ? (
                history.map((item) => (
                  <Link
                    key={item.id}
                    href={`/app/results?id=${item.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm transition hover:border-indigo-200"
                  >
                    <div>
                      <p className="font-medium text-slate-900 capitalize">{item.docType} report</p>
                      <p className="text-xs text-slate-500">
                        {formatDate(item.createdAt)} at {formatTime(item.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">{formatCurrency(item.summary.total)}</p>
                      <p className="text-xs text-slate-500">{item.summary.flaggedCount} flags</p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                  No recent analyses yet. Run a bill to see it here.
                </div>
              )}
            </CardContent>
          </Card>

          {processing ? (
            <Card>
              <CardContent className="space-y-4 pt-6">
                <Stepper activeIndex={step} />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </section>

      <UpgradeDialog
        open={showUpgrade}
        onOpenChange={setShowUpgrade}
        onUpgrade={() => handleCheckout("subscription")}
        onBuyCredits={() => handleCheckout("payment")}
      />

      <Dialog open={confirmClear} onOpenChange={setConfirmClear}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear local history?</DialogTitle>
            <DialogDescription>
              This removes recent analyses stored in this browser. Billing credits and email stay intact.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmClear(false)}>
              Cancel
            </Button>
            <Button onClick={handleClearHistory}>Clear history</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
