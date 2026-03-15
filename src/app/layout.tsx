import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const headingFont = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Jonny Czar — Product Design Manager",
    template: "%s",
  },
  description:
    "Product design portfolio featuring case studies, articles, side projects, and talks.",
  metadataBase: new URL("https://www.jonnyczar.com"),
  openGraph: {
    title: "Jonny Czar — Product Design Manager",
    description:
      "Product design portfolio featuring case studies, articles, side projects, and talks.",
    url: "/",
    siteName: "Jonny Czar",
    images: [
      {
        url: "/assets/jonnyczar/hero/jonny-hero.png",
        width: 1200,
        height: 630,
        alt: "Jonny Czar",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        {children}
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
