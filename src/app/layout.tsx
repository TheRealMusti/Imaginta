import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { GlobalEnvironment } from "@/components/layout/GlobalEnvironment";
import { AtmosphereProvider } from "@/components/AtmosphereProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

// TODO: Create /public/og-image.jpg (1200x630px)
// with Imaginta wordmark on dark void background

export const metadata: Metadata = {
  title: {
    default: "Imaginta — Creative Digital Agency, Brussels",
    template: "%s — Imaginta",
  },
  description:
    "We build brands, websites, and digital tools for businesses that are serious about growth. Brussels-based studio, working worldwide.",
  keywords: [
    "digital agency",
    "Brussels",
    "brand identity",
    "web development",
    "creative agency",
    "website design Belgium",
  ],
  authors: [{ name: "Imaginta Studio" }],
  creator: "Imaginta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://imaginta.com",
    siteName: "Imaginta",
    title: "Imaginta — Creative Digital Agency, Brussels",
    description:
      "We build brands, websites, and digital tools for businesses that are serious about growth.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Imaginta — Creative Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Imaginta — Creative Digital Agency, Brussels",
    description:
      "We build brands, websites, and digital tools for businesses that are serious about growth.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://imaginta.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="relative">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <GlobalEnvironment>
          <AtmosphereProvider>
            {children}
          </AtmosphereProvider>
        </GlobalEnvironment>
      </body>
    </html>
  );
}
