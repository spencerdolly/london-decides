import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Atkinson_Hyperlegible,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://londondecides.ca"),
  title: "London Decides: the 2026 London, Ontario municipal election, explained",
  description:
    "The whole election in one honest place: the races, the records, the receipts. All sourced. Nonpartisan voter education for London, Ontario's October 26, 2026 municipal election.",
  openGraph: {
    title: "London Decides",
    description:
      "Your ward. Your city. Your call. The whole election in one honest place. London ON votes October 26, 2026.",
    url: "https://londondecides.ca",
    siteName: "London Decides",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "London Decides",
    description:
      "The races, the records, the receipts. All sourced. London ON votes October 26, 2026.",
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
      className={`${bricolage.variable} ${atkinson.variable} h-full antialiased`}
    >
      <head>
        {/* Warm the ArcGIS geocoder connection (ward finder's one live fetch)
            so the first address lookup skips the DNS + TLS handshake. */}
        <link rel="preconnect" href="https://geocode.arcgis.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://geocode.arcgis.com" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
