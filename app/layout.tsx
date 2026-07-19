import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ScrollToTop from "@/components/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const siteUrl = "https://mizanurrahman.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Mizanur Rahman | AI Virtual Assistant & Presentation Designer",
    template: "%s | Md. Mizanur Rahman"
  },
  description:
    "AI virtual assistant, presentation designer, and research support specialist helping startups, researchers, and entrepreneurs work smarter.",
  keywords: [
    "AI Virtual Assistant",
    "Presentation Designer",
    "Canva Expert",
    "Research Assistant",
    "Excel Dashboard Designer",
    "Freelancer",
    "Fiverr",
    "Upwork"
  ],
  authors: [{ name: "Md. Mizanur Rahman" }],
  openGraph: {
    title: "Md. Mizanur Rahman | AI Virtual Assistant & Presentation Designer",
    description:
      "Helping businesses, researchers, and entrepreneurs save time through AI-powered virtual assistance, presentation design, and research support.",
    url: siteUrl,
    siteName: "Md. Mizanur Rahman",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Mizanur Rahman | AI Virtual Assistant & Presentation Designer",
    description:
      "AI-powered virtual assistance, presentation design, and research support for international clients."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Md. Mizanur Rahman",
  jobTitle: "AI Virtual Assistant & Presentation Designer",
  url: siteUrl,
  sameAs: [
    "https://linkedin.com/in/mizanur-rahman",
    "https://github.com/mizanur-rahman",
    "https://fiverr.com/mizanur_rahman",
    "https://upwork.com/freelancers/mizanurrahman"
  ],
  knowsAbout: [
    "AI Virtual Assistance",
    "Presentation Design",
    "Canva",
    "Excel",
    "SPSS",
    "Research Support"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          {children}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
