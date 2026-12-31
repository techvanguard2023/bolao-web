import { apiFetch } from "@/shared/api/server-client";
import type { AtualizarJogoInput, CriarJogoInput, GerarJogosInput, Jogo } from "../model/types";

export function listJogos(bolaoId: number): Promise<Jogo[]> {
  return apiFetch<Jogo[]>(`/boloes/${bolaoId}/jogos`);
}

export function createJogo(bolaoId: number, input: CriarJogoInput): Promise<Jogo> {
  return apiFetch<Jogo>(`/boloes/${bolaoId}/jogos`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function gerarJogos(bolaoId: number, input: GerarJogosInput): Promise<Jogo[]> {
  return apiFetch<Jogo[]>(`/boloes/${bolaoId}/jogos/gerar`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function marcarJogosFeitos(bolaoId: number): Promise<Jogo[]> {
  return apiFetch<Jogo[]>(`/boloes/${bolaoId}/jogos/marcar-feitos`, { method: "POST" });
}

export function updateJogo(id: number, input: AtualizarJogoInput): Promise<Jogo> {
  return apiFetch<Jogo>(`/jogos/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteJogo(id: number): Promise<void> {
  return apiFetch<void>(`/jogos/${id}`, { method: "DELETE" });
}
