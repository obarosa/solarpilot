import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SolarPilot — O copiloto inteligente do teu sistema solar",
  description: "Otimiza automaticamente produção, bateria e carregamento do carro elétrico para reduzires a tua fatura — com controlo total.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
