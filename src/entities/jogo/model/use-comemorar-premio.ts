"use client";

import { useEffect } from "react";
import { soltarConfete } from "@/shared/lib/soltar-confete";

/**
 * Solta confete na primeira vez que este navegador vê o prêmio. A chave identifica o resultado;
 * null enquanto não há prêmio.
 */
export function useComemorarPremio(chave: string | null): void {
  useEffect(() => {
    if (chave === null || jaComemorou(chave)) return;
    soltarConfete().catch(() => {
      // Sem confete a página continua completa: o prêmio também está escrito.
    });
  }, [chave]);
}

function jaComemorou(chave: string): boolean {
  const item = `premio-comemorado:${chave}`;
  try {
    if (localStorage.getItem(item) !== null) return true;
    localStorage.setItem(item, "1");
  } catch {
    // Navegador sem armazenamento: comemora a cada visita.
  }
  return false;
}
