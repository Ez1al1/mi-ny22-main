import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import WhatsAppFab from "./components/WhatsAppFab";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const notoNaskh = Noto_Naskh_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MI-NY · Muslim Burial at Roslyn Cemetery",
  description:
    "A dignified, Sharia-aligned resting place for our Muslim community at the historic Roslyn Cemetery in Greenvale, NY. Reserve a grave, plan ahead, or arrange urgently with full transparency.",
  metadataBase: new URL("https://mi-ny.net"),
  openGraph: {
    title: "MI-NY · Muslim Burial at Roslyn Cemetery",
    description:
      "Sharia-aligned grave reservations and funeral services at Roslyn Cemetery in Greenvale, NY.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cormorant.variable} ${notoNaskh.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
          <WhatsAppFab />
        </LanguageProvider>
      </body>
    </html>
  );
}
