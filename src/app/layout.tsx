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

export const metadata: Metadata = {
  title: "Imaginta",
  description: "Imaginta Creative Agency",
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
