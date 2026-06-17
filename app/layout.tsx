import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crystal — Stop re-planning the same integration",
  description:
    "Crystal is a Claude Code plugin (skill + MCP) with a registry of crystallized integration plans. Before it burns 200k tokens planning, Claude finds a generic plan and adapts it to your exact stack.",
  keywords: [
    "Claude Code plugin",
    "MCP",
    "integration plans",
    "token crystallization",
    "developer tools",
    "API integration",
  ],
  openGraph: {
    title: "Crystal — Stop re-planning the same integration",
    description:
      "A Claude Code plugin with an open registry of crystallized integration plans. Crystallize once, reuse forever.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="blueprint-grid" aria-hidden />
        <div className="blueprint-glow" aria-hidden />
        {children}
      </body>
    </html>
  );
}
