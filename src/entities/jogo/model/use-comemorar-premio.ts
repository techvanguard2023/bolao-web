"use client";

import { useEffect } from "react";
import { soltarConfete } from "@/shared/lib/soltar-confete";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";

/** Solta confete na primeira vez que este navegador vê o prêmio deste resultado. */
export function useComemorarPremio(
  bolaoId: number,
  resultado: ResultadoLoteria | null,
  premiados: number,
): void {
  const chave = resultado && premiados > 0 ? identificarResultado(bolaoId, resultado) : null;

  useEffect(() => {
    if (chave === null || jaComemorou(chave)) return;
    soltarConfete().catch(() => {
      // Sem confete a página continua completa: o prêmio também está escrito.
    });
  }, [chave]);
}

/** Em ordem crescente, para o oficial igual ao informado à mão não contar como outro resultado. */
function identificarResultado(bolaoId: number, resultado: ResultadoLoteria): string {
  const sorteios = [resultado.dezenas, resultado.dezenas_segundo_sorteio ?? []];
  return [bolaoId, resultado.concurso, ...sorteios.map((dezenas) => [...dezenas].sort().join("-"))].join(":");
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
