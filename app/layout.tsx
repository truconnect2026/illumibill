import "./globals.css";
import { Inter } from "next/font/google";
import { ToastProvider } from "@/ui/toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "IllumiBill - Bill Decoder",
  description: "Understand any bill in minutes with clear flags and explanations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}