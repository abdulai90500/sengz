import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sengz Global Express – Your Trusted Event Ticketing Platform",
  description:
    "Buy tickets, create events, and manage attendees with Sengz Global Express — Sierra Leone's premier event ticketing platform. Call: +232 79 711525",
  keywords: ["events", "tickets", "Sierra Leone", "Sengz Global Express", "event management", "QR tickets"],
  openGraph: {
    title: "Sengz Global Express – Event Ticketing Platform",
    description: "Buy tickets online for events in Sierra Leone. QR-code tickets delivered instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
