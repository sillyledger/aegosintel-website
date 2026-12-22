import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const title = "Aegos, a personal experiment by Point7";
const description = "A personal AI brain I'm building for my own use. An experiment by Point7, not a product.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aegosintel.com"),
  title,
  description,
  alternates: { canonical: "https://www.aegosintel.com" },
  openGraph: {
    type: "website",
    url: "https://www.aegosintel.com",
    siteName: "Aegos",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#161616",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
