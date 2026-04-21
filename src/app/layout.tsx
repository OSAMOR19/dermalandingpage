import type { Metadata } from "next";
import { Instrument_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wholesale Beauty Hub | Advanced Skin Care & Analysis",
  description: "Comprehensive care for your skin's health and beauty with AI-powered skin analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-screen bg-background">
        {children}
      </body>
    </html>
  );
}


