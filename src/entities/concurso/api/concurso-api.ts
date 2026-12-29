import { apiFetch } from "@/shared/api/server-client";
import type {
  ConcursoEncerrado,
  ConferenciaConcurso,
  DefinirConcursoInput,
  EncerrarConcursoInput,
} from "../model/types";

export function listConcursosEncerrados(bolaoId: number): Promise<ConcursoEncerrado[]> {
  return apiFetch<ConcursoEncerrado[]>(`/boloes/${bolaoId}/concursos`);
}

export function definirConcurso(
  bolaoId: number,
  input: DefinirConcursoInput,
): Promise<{ concurso_atual: number }> {
  return apiFetch<{ concurso_atual: number }>(`/boloes/${bolaoId}/concurso`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function conferirConcurso(bolaoId: number): Promise<ConferenciaConcurso> {
  return apiFetch<ConferenciaConcurso>(`/boloes/${bolaoId}/concurso/conferir`, { method: "POST" });
}

export function encerrarConcurso(
  bolaoId: number,
  input: EncerrarConcursoInput,
): Promise<{ concurso_atual: number }> {
  return apiFetch<{ concurso_atual: number }>(`/boloes/${bolaoId}/concurso/encerrar`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
