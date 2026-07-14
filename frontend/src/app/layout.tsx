import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MM Academic Consultancy | Premium Research & Publication Support",
  description:
    "MM Academic Consultancy provides premium academic consultation, PhD assistance, research paper writing, M.Tech projects guidance, AI & ML consultancy, and publication support. Partnering with you for academic excellence.",
  keywords: [
    "academic consultancy",
    "PhD assistance",
    "research paper writing",
    "publication support",
    "thesis writing",
    "journal publication",
    "M.Tech projects",
    "AI ML projects",
    "IEEE publications",
    "academic editing",
  ].join(", "),
  authors: [{ name: "MM Academic Consultancy" }],
  creator: "MM Academic Consultancy",
  publisher: "MM Academic Consultancy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "MM Academic Consultancy | Premium Research & Publication Support",
    description:
      "Expert PhD guidance, scientific research development, thesis writing, and journal publication support. Elevate your research with our premium academic services.",
    url: "https://mmacademicconsultancy.com",
    siteName: "MM Academic Consultancy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MM Academic Consultancy | Premium Research & Publication Support",
    description:
      "Expert PhD guidance, scientific research development, thesis writing, and journal publication support. Elevate your research with our premium academic services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#021235",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-primary-navy-dark text-text-light selection:bg-accent-gold selection:text-primary-navy">
        {children}
      </body>
    </html>
  );
}
