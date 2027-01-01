import type { MetadataRoute } from "next";
import { COR_DO_TEMA } from "@/shared/config/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Bolão Web",
    short_name: "Bolão",
    description: "Gestão de bolões de loteria",
    lang: "pt-BR",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: COR_DO_TEMA,
    theme_color: COR_DO_TEMA,
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png" },
      // Com folga nas bordas: o Android recorta em círculo, gota ou quadrado.
      { src: "/icones/icone-recortavel-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
