import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zeta Consultoria | Estratégia e soluções corporativas",
  description:
    "Consultoria B2B para soluções corporativas, com parceria comercial com a United Class em planos de saúde, seguros e benefícios empresariais.",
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
