import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site-url";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getSiteUrl();

const ogImage =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&h=630&q=80";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Flavour Art Caterers | Premium Catering & Event Management in Ranchi",
    template: `%s | ${SITE.shortName}`,
  },
  description:
    "Premium wedding catering, corporate events, and full event management in Ranchi — Indian, Chinese, South Indian & Continental cuisines. Caterers in Ranchi for 100–1000+ guests.",
  keywords: [
    "caterers in Ranchi",
    "wedding catering Ranchi",
    "event management Ranchi",
    "corporate catering Ranchi",
    "Flavour Art Caterers",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: SITE.shortName,
    title:
      "Flavour Art Caterers | Premium Catering & Event Management in Ranchi",
    description:
      "Premium catering & event management in Ranchi — weddings, corporate events, and customized menus.",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Elegant wedding and catering celebration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Flavour Art Caterers | Premium Catering & Event Management in Ranchi",
    description:
      "Premium catering & event management in Ranchi — weddings, corporate events, customized menus.",
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
