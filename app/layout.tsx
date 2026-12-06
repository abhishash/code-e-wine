import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import "./globals.css";
import VisitorTracker from "@/components/common/VisitorTracker";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codex Pro — Thoughtful Software, Meaningful Progress",
  description:
    "Codex Pro partners with ambitious teams to design and build digital products, AI solutions, and cloud platforms that make a real difference.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {/* <VisitorTracker /> */}
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}