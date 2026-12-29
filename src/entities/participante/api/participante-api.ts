import { apiFetch } from "@/shared/api/server-client";
import type {
  AtualizarParticipanteInput,
  CriarParticipanteInput,
  Participante,
  SaldoParticipante,
} from "../model/types";

export function listParticipantes(bolaoId: number): Promise<Participante[]> {
  return apiFetch<Participante[]>(`/boloes/${bolaoId}/participantes`);
}

export function createParticipante(
  bolaoId: number,
  input: CriarParticipanteInput,
): Promise<Participante> {
  return apiFetch<Participante>(`/boloes/${bolaoId}/participantes`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateParticipante(
  id: number,
  input: AtualizarParticipanteInput,
): Promise<Participante> {
  return apiFetch<Participante>(`/participantes/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteParticipante(id: number): Promise<void> {
  return apiFetch<void>(`/participantes/${id}`, { method: "DELETE" });
}

export function getSaldoParticipante(id: number): Promise<SaldoParticipante> {
  return apiFetch<SaldoParticipante>(`/participantes/${id}/saldo`);
}
