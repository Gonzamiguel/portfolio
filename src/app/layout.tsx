import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { RecruiterChat } from "@/components/RecruiterChat";
import { siteConfig } from "@/data/portfolioData";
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
  title: {
    default: `${siteConfig.name} | ${siteConfig.identityBadge}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.headline,
  keywords: [
    "Software Engineer",
    "Data Science",
    "Full Stack",
    "Machine Learning",
    "Next.js",
    "SQL",
    siteConfig.name,
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.identityBadge}`,
    description: siteConfig.headline,
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-zinc-50 font-sans text-zinc-950">
        {children}
        <RecruiterChat />
      </body>
    </html>
  );
}
