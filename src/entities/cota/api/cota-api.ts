import { apiFetch } from "@/shared/api/server-client";
import type { AtualizarCotaInput, Cota, CriarCotaInput, PagamentoPendente } from "../model/types";

export function listCotas(bolaoId: number): Promise<Cota[]> {
  return apiFetch<Cota[]>(`/boloes/${bolaoId}/cotas`);
}

export function createCota(bolaoId: number, input: CriarCotaInput): Promise<Cota> {
  return apiFetch<Cota>(`/boloes/${bolaoId}/cotas`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateCota(id: number, input: AtualizarCotaInput): Promise<Cota> {
  return apiFetch<Cota>(`/cotas/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteCota(id: number): Promise<void> {
  return apiFetch<void>(`/cotas/${id}`, { method: "DELETE" });
}

export function listPagamentosPendentes(bolaoId: number): Promise<PagamentoPendente[]> {
  return apiFetch<PagamentoPendente[]>(`/boloes/${bolaoId}/pagamentos-pendentes`);
}

export function confirmarPagamento(id: number): Promise<Cota> {
  return apiFetch<Cota>(`/pagamentos-pendentes/${id}/confirmar`, { method: "POST" });
}

export function recusarPagamento(id: number): Promise<void> {
  return apiFetch<void>(`/pagamentos-pendentes/${id}`, { method: "DELETE" });
}
