"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type { Participante } from "@/entities/participante/model/types";
import type {
  GrupoWhatsapp,
  ImportarParticipantesInput,
  MembrosGrupo,
} from "@/entities/whatsapp/model/types";

export type ManageWhatsappState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string; semConexao: boolean };

export function useManageWhatsapp(bolaoId: number) {
  const router = useRouter();
  const [state, setState] = useState<ManageWhatsappState>({ status: "idle" });

  async function enviar<T>(caminho: string, erroPadrao: string, init?: RequestInit): Promise<T | null> {
    setState({ status: "loading" });
    try {
      const resposta = await clientFetch<T>(caminho, init);
      setState({ status: "idle" });
      if (init) router.refresh();
      return resposta;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : erroPadrao,
        semConexao: error instanceof ApiError && error.status === 409,
      });
      return null;
    }
  }

  function listarGrupos(): Promise<GrupoWhatsapp[] | null> {
    return enviar("/api/whatsapp/grupos", "Erro ao buscar os grupos do WhatsApp.");
  }

  function vincular(grupoId: string): Promise<unknown> {
    return enviar(`/api/boloes/${bolaoId}/whatsapp`, "Erro ao vincular o grupo.", {
      method: "PUT",
      body: JSON.stringify({ grupo_id: grupoId }),
    });
  }

  function desvincular(): Promise<unknown> {
    return enviar(`/api/boloes/${bolaoId}/whatsapp`, "Erro ao desvincular o grupo.", {
      method: "DELETE",
    });
  }

  function listarMembros(): Promise<MembrosGrupo | null> {
    return enviar(`/api/boloes/${bolaoId}/whatsapp/membros`, "Erro ao buscar os membros do grupo.");
  }

  function importar(input: ImportarParticipantesInput): Promise<Participante[] | null> {
    return enviar(
      `/api/boloes/${bolaoId}/participantes/importar`,
      "Erro ao importar os participantes.",
      { method: "POST", body: JSON.stringify(input) },
    );
  }

  return { state, listarGrupos, vincular, desvincular, listarMembros, importar };
}
