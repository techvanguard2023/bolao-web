import "server-only";
import { apiFetch } from "@/shared/api/server-client";
import type { SalvarVotacaoInput, SugestaoDeJogo, Votacao } from "../model/types";

export async function getVotacao(bolaoId: number): Promise<Votacao | null> {
  const { votacao } = await apiFetch<{ votacao: Votacao | null }>(`/boloes/${bolaoId}/votacao`);
  return votacao;
}

export function abrirVotacao(bolaoId: number, input: SalvarVotacaoInput): Promise<Votacao> {
  return apiFetch<Votacao>(`/boloes/${bolaoId}/votacao`, { method: "POST", body: JSON.stringify(input) });
}

export function atualizarVotacao(bolaoId: number, input: SalvarVotacaoInput): Promise<Votacao> {
  return apiFetch<Votacao>(`/boloes/${bolaoId}/votacao`, { method: "PUT", body: JSON.stringify(input) });
}

export function cancelarVotacao(bolaoId: number): Promise<void> {
  return apiFetch<void>(`/boloes/${bolaoId}/votacao`, { method: "DELETE" });
}

export function encerrarVotacao(bolaoId: number): Promise<Votacao> {
  return apiFetch<Votacao>(`/boloes/${bolaoId}/votacao/encerrar`, { method: "POST" });
}

/** Manda no grupo o aviso de abertura, ou o lembrete se ela já foi avisada. */
export function avisarVotacao(bolaoId: number): Promise<Votacao> {
  return apiFetch<Votacao>(`/boloes/${bolaoId}/votacao/avisar`, { method: "POST" });
}

export function sugerirJogo(bolaoId: number, quantidadeNumeros: number): Promise<SugestaoDeJogo> {
  return apiFetch<SugestaoDeJogo>(`/boloes/${bolaoId}/votacao/sugestao`, {
    method: "POST",
    body: JSON.stringify({ quantidade_numeros: quantidadeNumeros }),
  });
}
