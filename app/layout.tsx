import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://growthai.example.com"),
  title: {
    default: "GrowthAI — AI Marketing on Autopilot",
    template: "%s · GrowthAI",
  },
  description:
    "GrowthAI is the all-in-one AI marketing platform. Generate on-brand campaigns, optimize ad spend, and scale content across every channel — from one workspace.",
  keywords: [
    "AI marketing",
    "marketing automation",
    "AI copywriter",
    "campaign optimization",
    "growth marketing",
    "GrowthAI",
  ],
  openGraph: {
    title: "GrowthAI — AI Marketing on Autopilot",
    description:
      "Generate on-brand campaigns, optimize ad spend, and scale content across every channel — from one workspace.",
    url: "https://growthai.example.com",
    siteName: "GrowthAI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowthAI — AI Marketing on Autopilot",
    description:
      "Generate on-brand campaigns, optimize ad spend, and scale content across every channel — from one workspace.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
