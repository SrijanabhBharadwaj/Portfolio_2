import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sriii — Srijanabh Bharadwaj",
  description:
    "Srijanabh Bharadwaj (Sriii) — B.Tech CSE (AI & ML) student at ASTU, Guwahati and Software Engineer Intern at Littlebox India. Building intelligent RAG systems, computer vision models, and clean full-stack applications.",
  authors: [{ name: "Srijanabh Bharadwaj" }],
  openGraph: {
    title: "Sriii — Srijanabh Bharadwaj",
    description:
      "B.Tech CSE (AI & ML) student at ASTU, Guwahati · Software Engineer Intern at Littlebox India.",
    type: "website",
    locale: "en_US",
    siteName: "Srijanabh Bharadwaj",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sriii — Srijanabh Bharadwaj",
    description:
      "B.Tech CSE (AI & ML) student at ASTU, Guwahati · Software Engineer Intern at Littlebox India.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full bg-canvas font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
