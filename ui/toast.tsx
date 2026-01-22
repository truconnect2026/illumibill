"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cn } from "@/lib/utils";

type ToastMessage = {
  id: string;
  title?: string;
  description?: string;
};

type ToastContextValue = {
  toast: (message: Omit<ToastMessage, "id">) => void;
};

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined);

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = React.useState<ToastMessage[]>([]);

  const toast = React.useCallback((message: Omit<ToastMessage, "id">) => {
    setMessages((prev) => [...prev, { ...message, id: crypto.randomUUID() }]);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        <ToastPrimitive.Viewport className="fixed right-6 top-6 z-50 flex w-80 flex-col gap-2" />
        {messages.map((message) => (
          <ToastPrimitive.Root
            key={message.id}
            duration={4000}
            className={cn(
              "rounded-xl border border-white/60 bg-white/90 px-4 py-3 shadow-soft data-[state=open]:animate-in data-[state=closed]:animate-out motion-reduce:animate-none"
            )}
            onOpenChange={(open) => {
              if (!open) {
                setMessages((prev) => prev.filter((item) => item.id !== message.id));
              }
            }}
          >
            {message.title ? (
              <ToastPrimitive.Title className="text-sm font-semibold">{message.title}</ToastPrimitive.Title>
            ) : null}
            {message.description ? (
              <ToastPrimitive.Description className="text-xs text-[hsl(var(--muted-foreground))]">
                {message.description}
              </ToastPrimitive.Description>
            ) : null}
          </ToastPrimitive.Root>
        ))}
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

export function Toaster() {
  return null;
}
