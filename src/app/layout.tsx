import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kasi-prasath.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kasi Prasath K — Software Developer, AI Builder & Co-Founder",
    template: "%s | Kasi Prasath K",
  },
  description:
    "Personal portfolio of Kasi Prasath K — B.Tech IT student, full-stack developer, AI builder behind PARO & PARO AI Lab, and co-founder of Zyphora Creations in Madurai.",
  keywords: [
    "Kasi Prasath K",
    "Software Developer",
    "Full-Stack Developer",
    "AI Builder",
    "PARO AI Companion",
    "PARO CallDesk",
    "Zyphora Creations",
    "Madurai",
    "Next.js Portfolio",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Kasi Prasath K — Software Developer, AI Builder & Co-Founder",
    description:
      "A student who builds software. A developer who explores AI. A creator building PARO. An entrepreneur who co-founded Zyphora Creations.",
    siteName: "Kasi Prasath K",
    images: [
      {
        url: "/images/kasi-portrait.jpg",
        width: 800,
        height: 800,
        alt: "Kasi Prasath K",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kasi Prasath K — Software Developer, AI Builder & Co-Founder",
    description:
      "Building software, exploring AI, creating PARO, and co-founding Zyphora Creations.",
    images: ["/images/kasi-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      data-theme="midnight"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-cyan-500/20">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
