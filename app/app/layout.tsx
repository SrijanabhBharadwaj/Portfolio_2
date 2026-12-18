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
  title: "Srijanabh Bharadwaj | ML Engineer • AI Researcher • Full-Stack Developer",
  description:
    "Portfolio of Srijanabh Bharadwaj — B.Tech CSE (AI & ML) at ASTU, Software Developer Intern at Littlebox India. Specializing in computer vision, explainable AI (Grad-CAM), Vision Transformers, and full-stack intelligent applications. Research intern at IIT BHU, space research at BSERC.",
  keywords: [
    "ML Engineer",
    "AI Researcher",
    "Computer Vision",
    "Explainable AI",
    "Grad-CAM",
    "Vision Transformers",
    "Full-Stack Developer",
    "PyTorch",
    "TensorFlow",
    "MERN Stack",
    "Deepfake Detection",
    "Medical Imaging AI",
    "Srijanabh Bharadwaj",
    "ASTU",
    "Littlebox India",
    "IIT BHU",
    "BSERC",
    "portfolio",
  ],
  authors: [{ name: "Srijanabh Bharadwaj" }],
  openGraph: {
    title: "Srijanabh Bharadwaj | ML Engineer • AI Researcher • Full-Stack Developer",
    description:
      "B.Tech CSE (AI & ML) at ASTU • Software Developer Intern at Littlebox India • Research Intern at IIT BHU • Space Research at BSERC • Computer Vision & Explainable AI Specialist",
    type: "website",
    locale: "en_US",
    siteName: "Srijanabh Bharadwaj Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Srijanabh Bharadwaj | ML Engineer • AI Researcher • Full-Stack Developer",
    description:
      "B.Tech CSE (AI & ML) at ASTU • Software Developer Intern at Littlebox India • Computer Vision • Explainable AI • Full-Stack • Research at IIT BHU & BSERC",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[#0B0F19] text-slate-100">{children}</body>
    </html>
  );
}
