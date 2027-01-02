import "server-only";
import { anonApiFetch } from "@/shared/api/anon-client";
import type { AcessoParticipante } from "../model/types";

export function getAcesso(token: string): Promise<AcessoParticipante> {
  return anonApiFetch<AcessoParticipante>(`/acesso/${encodeURIComponent(token)}`);
}

export function conferirPeloAcesso(token: string): Promise<{ sorteado: boolean }> {
  return anonApiFetch<{ sorteado: boolean }>(`/acesso/${encodeURIComponent(token)}/conferir`, {
    method: "POST",
  });
}

export function votarPeloAcesso(token: string, numeros: string): Promise<void> {
  return anonApiFetch<void>(`/acesso/${encodeURIComponent(token)}/voto`, {
    method: "PUT",
    body: JSON.stringify({ numeros }),
  });
}
