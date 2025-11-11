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
  title: "Nivora Home Bakery | Crafted Cakes & Sweet Moments",
  description:
    "Nivora is a home bakery led by Nora and Victor, crafting elegant celebration cakes with seasonal flavors and heartfelt service.",
  keywords: [
    "Nivora",
    "home bakery",
    "custom cakes",
    "wedding cakes",
    "celebration desserts",
  ],
  openGraph: {
    title: "Nivora Home Bakery",
    description:
      "Small-batch cakes handcrafted by Nora and Victor for every milestone.",
    url: "https://agentic-a3f6212c.vercel.app",
    siteName: "Nivora Bakery",
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://agentic-a3f6212c.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-cream text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
