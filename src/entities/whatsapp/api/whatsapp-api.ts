import { apiFetch } from "@/shared/api/server-client";
import type { Participante } from "@/entities/participante/model/types";
import type {
  ConexaoWhatsapp,
  GrupoWhatsapp,
  ImportarParticipantesInput,
  MembrosGrupo,
  VincularGrupoInput,
} from "../model/types";

export function getConexao(): Promise<ConexaoWhatsapp> {
  return apiFetch<ConexaoWhatsapp>("/whatsapp");
}

export function conectarWhatsapp(): Promise<ConexaoWhatsapp> {
  return apiFetch<ConexaoWhatsapp>("/whatsapp/conectar", { method: "POST" });
}

export function desconectarWhatsapp(): Promise<void> {
  return apiFetch<void>("/whatsapp", { method: "DELETE" });
}

export function listGrupos(): Promise<GrupoWhatsapp[]> {
  return apiFetch<GrupoWhatsapp[]>("/whatsapp/grupos");
}

export function vincularGrupo(bolaoId: number, input: VincularGrupoInput): Promise<unknown> {
  return apiFetch(`/boloes/${bolaoId}/whatsapp`, { method: "PUT", body: JSON.stringify(input) });
}

export function desvincularGrupo(bolaoId: number): Promise<void> {
  return apiFetch<void>(`/boloes/${bolaoId}/whatsapp`, { method: "DELETE" });
}

export function listMembros(bolaoId: number): Promise<MembrosGrupo> {
  return apiFetch<MembrosGrupo>(`/boloes/${bolaoId}/whatsapp/membros`);
}

export function importarParticipantes(
  bolaoId: number,
  input: ImportarParticipantesInput,
): Promise<Participante[]> {
  return apiFetch<Participante[]>(`/boloes/${bolaoId}/participantes/importar`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
