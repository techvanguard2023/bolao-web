import type { Metadata } from "next";
import { Figtree, Gabarito } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const fonteTexto = Figtree({ subsets: ["latin"], variable: "--fonte-texto" });
const fonteTitulo = Gabarito({ subsets: ["latin"], variable: "--fonte-titulo" });

export const metadata: Metadata = {
  title: "Bolão Web",
  description: "Gestão de bolões de loteria (Mega-Sena e demais modalidades da Caixa)",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonteTexto.variable} ${fonteTitulo.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
