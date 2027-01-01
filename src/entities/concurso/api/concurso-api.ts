import { apiFetch } from "@/shared/api/server-client";
import type {
  ConcursoEncerrado,
  ConferenciaConcurso,
  DefinirConcursoInput,
  EncerrarConcursoInput,
  InformarResultadoInput,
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

export function informarResultado(bolaoId: number, input: InformarResultadoInput): Promise<void> {
  return apiFetch<void>(`/boloes/${bolaoId}/concurso/resultado`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function apagarResultado(bolaoId: number): Promise<void> {
  return apiFetch<void>(`/boloes/${bolaoId}/concurso/resultado`, { method: "DELETE" });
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
