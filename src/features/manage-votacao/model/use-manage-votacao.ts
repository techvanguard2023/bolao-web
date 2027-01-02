"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/shared/api/api-error";
import { clientFetch } from "@/shared/api/client-fetch";
import type { SalvarVotacaoInput, SugestaoDeJogo } from "@/entities/votacao/model/types";

export function useManageVotacao(bolaoId: number) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function enviar<T>(caminho: string, method: string, corpo?: unknown): Promise<T | null> {
    setEnviando(true);
    setErro(null);
    try {
      return await clientFetch<T>(`/api/boloes/${bolaoId}/votacao${caminho}`, {
        method,
        body: corpo === undefined ? undefined : JSON.stringify(corpo),
      });
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível concluir. Tente de novo.");
      return null;
    } finally {
      setEnviando(false);
    }
  }

  async function mudar(caminho: string, method: string, corpo?: unknown): Promise<boolean> {
    const mudou = (await enviar<unknown>(caminho, method, corpo)) !== null;
    if (mudou) router.refresh();
    return mudou;
  }

  return {
    enviando,
    erro,
    abrir: (input: SalvarVotacaoInput) => mudar("", "POST", input),
    atualizar: (input: SalvarVotacaoInput) => mudar("", "PUT", input),
    encerrar: () => mudar("/encerrar", "POST"),
    avisar: () => mudar("/avisar", "POST"),
    cancelar: () => mudar("", "DELETE"),
    sugerir: (quantidadeNumeros: number) =>
      enviar<SugestaoDeJogo>("/sugestao", "POST", { quantidade_numeros: quantidadeNumeros }),
  };
}
