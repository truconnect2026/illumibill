"use client";

import { useRef } from "react";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";
import { FileText, UploadCloud } from "lucide-react";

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

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">Upload a bill</p>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              PDF or image. We extract text securely and locally in memory.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={onDemo} disabled={processing}>
            Try demo bill
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className={cn(
            "flex min-h-[160px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 text-center transition hover:border-indigo-200",
            isDisabled && "cursor-not-allowed opacity-60"
          )}
          onClick={() => {
            if (!isDisabled) {
              inputRef.current?.click();
            }
          }}
        >
          <UploadCloud className="h-6 w-6 text-indigo-500" />
          <div>
            <p className="text-sm font-medium">Drop your invoice or browse</p>
            <p className="text-xs text-slate-500">PDF, PNG, or JPG. Max 10MB.</p>
          </div>
          {selectedFile ? (
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              <FileText className="h-3.5 w-3.5" />
              {selectedFile.name}
            </div>
          ) : null}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              onFileSelect(file);
            }
          }}
          disabled={isDisabled}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" size="sm" onClick={onToggleText}>
            {showText ? "Hide text input" : "Paste text instead"}
          </Button>
          {selectedFile ? (
            <Button variant="outline" size="sm" onClick={onClear}>
              Clear file
            </Button>
          ) : null}
        </div>
        {showText ? (
          <textarea
            value={textValue}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Paste itemized bill text here..."
            className="min-h-[140px] w-full rounded-xl border border-slate-200 bg-white/80 p-3 text-sm"
            disabled={isDisabled}
          />
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Button onClick={onAnalyze} disabled={disableAnalyze}>
            Analyze bill
          </Button>
        </div>
        {errorMessage ? (
          <div className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
            <p className="text-sm font-semibold">We hit a snag</p>
            <p className="mt-1">{errorMessage}</p>
            {fallbackMessage ? <p className="mt-1">{fallbackMessage}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={onToggleText}>
                Paste text
              </Button>
              <Button size="sm" onClick={onDemo}>
                Try demo bill
              </Button>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
