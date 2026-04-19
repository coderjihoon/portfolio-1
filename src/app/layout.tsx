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
    default: "Jiho Han | 마케팅 기반 웹디자이너",
    template: "%s",
  },
  description:
    "케이스 스터디, 아티클, 사이드 프로젝트, 강연 활동을 담은 Jiho Han의 포트폴리오입니다.",
  metadataBase: new URL("https://www.jonnyczar.com"),
  openGraph: {
    title: "Jiho Han | 마케팅 기반 웹디자이너",
    description:
      "케이스 스터디, 아티클, 사이드 프로젝트, 강연 활동을 담은 Jiho Han의 포트폴리오입니다.",
    url: "/",
    siteName: "Jiho Han",
    images: [
      {
        url: "/assets/jonnyczar/hero/jonny-hero.png",
        width: 1200,
        height: 630,
        alt: "Jiho Han",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        {children}
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
