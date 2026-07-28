import type { Metadata } from "next";
import "./globals.css";
import { PUBLIC_SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(PUBLIC_SITE_URL),
  title: {
    default: "Zeta Consultoria | Estratégia e soluções corporativas",
    template: "%s | Zeta Consultoria",
  },
  description:
    "Consultoria B2B para soluções corporativas, com parceria comercial com a United Class em planos de saúde, seguros e benefícios empresariais.",
  alternates: {
    canonical: PUBLIC_SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
