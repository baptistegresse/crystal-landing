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
  title: "Crystal — Arrête de re-planifier la même intégration",
  description:
    "Crystal est un plugin Claude Code (skill + MCP) avec un registre de cristaux d'intégration composables. Au lieu de cramer 200k tokens à planifier, Claude compose des cristaux vérifiés et les adapte à ta stack exacte.",
  keywords: [
    "plugin Claude Code",
    "MCP",
    "plans d'intégration",
    "crystallisation de tokens",
    "outils développeur",
    "intégration d'API",
  ],
  openGraph: {
    title: "Crystal — Arrête de re-planifier la même intégration",
    description:
      "Un plugin Claude Code avec un registre ouvert de cristaux d'intégration. Crystallise une fois, réutilise pour toujours.",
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
      lang="fr"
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
