import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://answerlens.vercel.app"),
  title: {
    default: "AnswerLens — LLM visibility intelligence",
    template: "%s | AnswerLens",
  },
  description:
    "A premium product demo for measuring how brands appear inside LLM-generated answers across visibility, recommendation, citations, and trust.",
  openGraph: {
    title: "AnswerLens — LLM visibility intelligence",
    description:
      "Measure how brands appear inside AI answers and identify the citations, competitors, and narratives shaping the result.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "AnswerLens — LLM visibility intelligence",
    description:
      "Measure how brands appear inside AI answers and identify the citations, competitors, and narratives shaping the result.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full bg-slate-950 font-sans text-white">{children}</body>
    </html>
  );
}
