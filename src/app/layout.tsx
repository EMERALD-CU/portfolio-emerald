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
  metadataBase: new URL("https://emeraldalphante.vercel.app"),
  title: {
    default: "Emerald Alphante Reirezqi | Data Science & Analytics Portfolio",
    template: "%s | Emerald Alphante Reirezqi",
  },
  description:
    "Portfolio of Emerald Alphante Reirezqi — Data Science student leveraging 4+ years of manufacturing and logistics experience for analytics, BI, and machine learning solutions.",
  keywords: [
    "Emerald Alphante Reirezqi",
    "Data Science",
    "Data Analyst",
    "Business Intelligence",
    "Machine Learning",
    "Python",
    "SQL",
    "Power BI",
    "Tableau",
    "Portfolio",
  ],
  authors: [{ name: "Emerald Alphante Reirezqi" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://emeraldalphante.vercel.app",
    siteName: "Emerald Alphante Reirezqi",
    title: "Emerald Alphante Reirezqi | Data Science & Analytics Portfolio",
    description:
      "Data Science, Business Intelligence, and Machine Learning portfolio combining analytical rigor with 4+ years of manufacturing and logistics domain experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emerald Alphante Reirezqi | Data Science & Analytics Portfolio",
    description:
      "Data Science, Business Intelligence, and Machine Learning portfolio.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}