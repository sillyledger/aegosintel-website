import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "aegos, a personal experiment by Point7";
const description = "A personal AI brain I'm building for my own use. An experiment by Point7, not a product.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aegosintel.com"),
  title,
  description,
  alternates: { canonical: "https://www.aegosintel.com" },
  openGraph: {
    type: "website",
    url: "https://www.aegosintel.com",
    siteName: "aegos",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
