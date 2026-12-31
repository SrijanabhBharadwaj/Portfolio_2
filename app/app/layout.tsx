import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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

const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t!=="light");}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}