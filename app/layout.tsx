import type { Metadata } from "next";
import { Inter, Stack_Sans_Text } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const display = Stack_Sans_Text({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-display-loaded",
  display: "swap",
  adjustFontFallback: false,
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  referrer: "no-referrer",
  title: "Appointment enquiry | Follicare Dermatology",
  description: "Explore hair and skin care at Follicare Dermatology and prepare an appointment enquiry.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
