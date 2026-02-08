import type { Metadata } from "next";
import { DM_Serif_Display, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const uiSans = Inter({
  variable: "--font-ui-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
  adjustFontFallback: false,
  subsets: ["latin"],
});

const displaySerif = DM_Serif_Display({
  variable: "--font-display-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  adjustFontFallback: false,
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-ui-mono",
  display: "swap",
  adjustFontFallback: false,
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fixora - Premium Home Services",
  description: "Fixora - Premium Home Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${uiSans.variable} ${displaySerif.variable} ${geistMono.variable}`}
    >
      <body className={`${uiSans.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
