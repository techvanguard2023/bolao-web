"use client";

import { useEffect, useState } from "react";
import { clientFetch } from "@/shared/api/client-fetch";

const INTERVALO = 30 * 60 * 1000;
/** Trocar de app várias vezes seguidas não precisa de uma consulta a cada volta. */
const INTERVALO_MINIMO = 60 * 1000;

/**
 * A versão publicada, quando é diferente da que está aberta; null enquanto são iguais.
 * Procura a cada 30 minutos e sempre que o app volta a ficar visível.
 */
export function useVersaoNova(): string | null {
  const [publicada, setPublicada] = useState<string | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    let ultimaConsulta = Date.now();

    async function procurar(): Promise<void> {
      if (!navigator.onLine || Date.now() - ultimaConsulta < INTERVALO_MINIMO) return;
      ultimaConsulta = Date.now();
      try {
        const { versao } = await clientFetch<{ versao: string }>("/api/versao", { cache: "no-store" });
        setPublicada(versao);
      } catch {
        // Sem conexão ou no meio de uma publicação: tenta de novo na próxima.
      }
    }

    function aoVoltar(): void {
      if (document.visibilityState === "visible") void procurar();
    }

    const relogio = setInterval(() => void procurar(), INTERVALO);
    document.addEventListener("visibilitychange", aoVoltar);
    return () => {
      clearInterval(relogio);
      document.removeEventListener("visibilitychange", aoVoltar);
    };
  }, []);

  return publicada === process.env.VERSAO_DO_APP ? null : publicada;
}
