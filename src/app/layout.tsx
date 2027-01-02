import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import type { ReactNode } from "react";
import { RegistrarServiceWorker } from "@/features/instalar-app/ui/registrar-service-worker";
import { COR_DO_TEMA } from "@/shared/config/constants";
import { Abertura } from "@/shared/ui/abertura";
import "./globals.css";

const fonteTexto = Figtree({ subsets: ["latin"], variable: "--fonte-texto" });
const fonteTitulo = Gabarito({ subsets: ["latin"], variable: "--fonte-titulo" });

export const metadata: Metadata = {
  title: "Bolão Web",
  description: "Gestão de bolões de loteria (Mega-Sena e demais modalidades da Caixa)",
  // No iPhone o site passa por baixo da barra de status; o globals.css reserva o espaço.
  appleWebApp: { capable: true, title: "Bolão", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: COR_DO_TEMA,
  viewportFit: "cover",
  // Sem zoom, como em um aplicativo. O iPhone ignora parte disto; o globals.css completa.
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // A abertura marca o <html> antes de o React assumir a página.
    <html
      lang="pt-BR"
      className={`${fonteTexto.variable} ${fonteTitulo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <Abertura />
        {children}
        <RegistrarServiceWorker />
      </body>
    </html>
  );
}
