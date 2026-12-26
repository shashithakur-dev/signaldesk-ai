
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
  title: {
    default: "SignalDesk AI | Customer Operations",
    template: "%s | SignalDesk AI",
  },
  description:
    "An intelligent customer operations platform powered by AI. Manage support tickets, understand customer sentiment, and improve support workflows.",
  applicationName: "SignalDesk AI",
  keywords: [
    "SignalDesk AI",
    "Customer Support",
    "AI Ticket Management",
    "Customer Operations",
    "Support Analytics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
