import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { identity } from "@/data/projects";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hamdan-portfolio.vercel.app"),
  title: {
    default: `${identity.name} — ${identity.role} · Dubai, UAE`,
    template: `%s — ${identity.name}`,
  },
  description:
    "Full-Stack Web Developer in Dubai. React, TypeScript, Node.js, PostgreSQL and production web apps: Larnce Store, pasteVIN, CineFlex.",
  openGraph: {
    type: "website",
    title: `${identity.name} — ${identity.role} · Dubai, UAE`,
    description:
      "Full-stack web apps with React, TypeScript, Node.js and real databases. Selected work: Larnce Store, pasteVIN, CineFlex.",
    url: "https://hamdan-portfolio.vercel.app",
    siteName: identity.name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${identity.name} — ${identity.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${identity.name} — ${identity.role} · Dubai, UAE`,
    description: "Full-stack web apps with React, TypeScript, Node.js and real databases.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-[var(--ink)]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
