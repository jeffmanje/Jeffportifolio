import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geoffrey Njihia | Network & Systems Engineer in Nairobi",
  description:
    "Geoffrey Njihia is an independent network and systems engineer in Nairobi, Kenya, providing network infrastructure, CCTV, hotel PMS, POS and systems administration services.",
  keywords: [
    "Geoffrey Njihia",
    "Network Engineer Nairobi",
    "IT Support Nairobi",
    "CCTV Installation Kenya",
    "Hotel PMS Support",
    "POS Installation",
    "Network Infrastructure Kenya"
  ],
  openGraph: {
    title: "Geoffrey Njihia | Network & Systems Engineer",
    description:
      "Business network infrastructure, CCTV, POS, hotel PMS and systems support in Nairobi, Kenya.",
    type: "website",
    locale: "en_KE",
    siteName: "Geoffrey Njihia"
  },
  twitter: {
    card: "summary",
    title: "Geoffrey Njihia | Network & Systems Engineer",
    description: "Network, CCTV, POS and hotel systems engineering in Nairobi."
  },
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}