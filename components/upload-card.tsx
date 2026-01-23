"use client";

import { useRef } from "react";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";
import { cta, dividers, focusRing, typography } from "@/lib/ui-tokens";
import { FileText, Sparkles, UploadCloud } from "lucide-react";

type UploadCardProps = {
  onFileSelect: (file: File) => void;
  onAnalyze: () => void;
  onDemo: () => void;
  disableAnalyze: boolean;
  processing: boolean;
  selectedFile?: File | null;
  onClear: () => void;
  onToggleText: () => void;
  showText: boolean;
  textValue: string;
  onTextChange: (value: string) => void;
  errorMessage?: string;
  fallbackMessage?: string;
};

const formatChips = ["PDF", "PNG", "JPG"];
const acceptedHint = "Accepted formats: PDF, PNG, JPG - Max 10MB";

export function UploadCard({
  onFileSelect,
  onAnalyze,
  onDemo,
  disableAnalyze,
  processing,
  selectedFile,
  onClear,
  onToggleText,
  showText,
  textValue,
  onTextChange,
  errorMessage,
  fallbackMessage
}: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isDisabled = processing;
  const handlePaste = () => {
    if (!showText) {
      onToggleText();
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className={cn("border-b bg-white/5", dividers.dark)}>
        <div className="-mx-6 -mt-5 mb-4 h-1 rounded-full neon-gradient" />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">Upload a bill</p>
            <p className="text-sm text-white/60">
              PDF or image. We extract text securely and locally in memory.
            </p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/10 px-2 py-0.5 text-[11px] text-white/70">
            Tool panel
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-5">
        <div className={cn("rounded-[24px] border bg-white/5 p-4", dividers.dark)}>
          <button
            type="button"
            className={cn(
              "flex min-h-[170px] w-full flex-col items-center justify-center gap-3 rounded-[22px]",
              "border border-dashed border-white/15 bg-white/5 px-6 text-center transition hover:border-white/30 hover:bg-white/10",
              focusRing,
              isDisabled && "cursor-not-allowed opacity-60"
            )}
            onClick={() => {
              if (!isDisabled) {
                inputRef.current?.click();
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (!isDisabled) {
                  inputRef.current?.click();
                }
              }
            }}
            disabled={isDisabled}
            aria-label="Upload a bill file"
          >
            <UploadCloud className="h-6 w-6 text-sky-300" />
            <div>
              <p className="text-sm font-medium text-white">Drop your invoice or browse</p>
              <p className="text-xs text-white/60">Fastest results with itemized statements.</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-white/60">
              {formatChips.map((format) => (
                <span
                  key={format}
                  className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] text-white/70"
                >
                  {format}
                </span>
              ))}
              <span className="text-[11px] text-white/50">Max 10MB</span>
            </div>
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,image/*"
            className="hidden"
            aria-label="Select a bill file"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                onFileSelect(file);
              }
            }}
            disabled={isDisabled}
          />
        </div>

        <div className={cn("rounded-[24px] border bg-white/5 p-4", dividers.dark)}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className={typography.label}>Status</p>
              <p className="mt-2 text-sm font-medium text-white">
                {selectedFile ? `Selected: ${selectedFile.name}` : "No file selected"}
              </p>
              <p className="text-xs text-white/60">{acceptedHint}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" onClick={onToggleText}>
                {showText ? "Hide text input" : "Paste text instead"}
              </Button>
              {selectedFile ? (
                <Button variant="outline" size="sm" onClick={onClear}>
                  Clear file
                </Button>
              ) : null}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {formatChips.map((format) => (
              <span
                key={`${format}-hint`}
                className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] text-white/70"
              >
                {format}
              </span>
            ))}
          </div>
          {selectedFile ? (
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/70">
              <FileText className="h-3.5 w-3.5" />
              {selectedFile.name}
            </div>
          ) : (
            <p className="mt-3 text-xs text-white/60">Add a file to unlock instant analysis.</p>
          )}
          {showText ? (
            <div className={cn("mt-4 border-t pt-4", dividers.dark)}>
              <label className={typography.label} htmlFor="paste-text">Paste itemized text</label>
              <textarea
                id="paste-text"
                value={textValue}
                onChange={(event) => onTextChange(event.target.value)}
                placeholder="Paste itemized bill text here..."
                className={cn(
                  "mt-2 min-h-[140px] w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white/80",
                  "placeholder:text-white/40",
                  focusRing
                )}
                disabled={isDisabled}
              />
            </div>
          ) : null}
        </div>

        <div className="rounded-[24px] border border-white/15 bg-white/5 p-4">
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className={cn("flex-1 text-base", cta.primary)}
              onClick={onAnalyze}
              disabled={disableAnalyze}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze bill
            </Button>
            <Button
              variant="outline"
              size="lg"
              className={cn("flex-1", cta.secondary)}
              onClick={onDemo}
              disabled={processing}
            >
              Try demo bill
            </Button>
          </div>
          <p className="mt-3 text-xs text-white/60">Runs locally in memory. Nothing stored after analysis.</p>
        </div>

        {errorMessage ? (
          <div
            className="rounded-[20px] border border-rose-400/40 bg-rose-400/15 px-4 py-3 text-xs text-rose-200"
            role="alert"
          >
            <p className="text-sm font-semibold">We could not read that file.</p>
            <p className="mt-1">{errorMessage}</p>
            {fallbackMessage ? <p className="mt-1">{fallbackMessage}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" onClick={handlePaste}>
                Paste text
              </Button>
              <Button variant="outline" size="sm" onClick={onDemo}>
                Try demo bill
              </Button>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
