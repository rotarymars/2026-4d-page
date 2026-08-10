import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { InlineScript } from "./inline-script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// The intro plays once per tab, on a cold arrival at the top page only. Reloads,
// and returns from another page of the site, skip it. This runs before the first
// paint so the splash never flashes on the way to being hidden.
const splashScript = `(function(){try{if(location.pathname!=="/")return;if(sessionStorage.getItem("4d-splash"))return;sessionStorage.setItem("4d-splash","1");document.documentElement.dataset.splash="show"}catch(e){}})()`;

export const metadata: Metadata = {
  title: "4D ハンバーガーショップの野望 | 都立小石川中等教育学校 4D",
  description: "都立小石川中等教育学校の創作展で上演する、4Dによる「ハンバーガーショップの野望」。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={splashScript} />
      </head>
      <body>{children}</body>
    </html>
  );
}
