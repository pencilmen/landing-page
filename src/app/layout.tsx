import type { Metadata } from "next";
import { Fragment_Mono } from "next/font/google";
import "./globals.css";

const fragmentMono = Fragment_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fragment-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEEL — Visual Designer",
  description:
    "Interactive portfolio of Neel — Visual & Product Designer crafting design systems, expressive interfaces, and WebGL experiments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fragmentMono.variable}>
      <body>{children}</body>
    </html>
  );
}
