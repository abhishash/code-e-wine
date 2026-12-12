import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toast";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "CodeRobo | Intelligent Machines, Connected Systems",
  description: "CodeRobo engineers humanoid robotics, embedded systems, AI, industrial automation, IoT, and advanced software.",
  applicationName: "CodeRobo",
  keywords: ["robotics engineering", "embedded systems", "humanoid robotics", "industrial automation", "IoT", "AI engineering", "software development"],
  icons: { icon: "/coderobo-mark.svg", shortcut: "/coderobo-mark.svg" },
  openGraph: { type: "website", siteName: "CodeRobo", title: "CodeRobo | Intelligent Machines, Connected Systems", description: "Robotics, embedded systems, AI, connected devices, and advanced software engineering." },
  twitter: { card: "summary_large_image", title: "CodeRobo | Intelligent Machines, Connected Systems", description: "Robotics, embedded systems, AI, connected devices, and advanced software engineering." },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
