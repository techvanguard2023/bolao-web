"use client";

import { useState } from "react";
import { ApiError } from "@/shared/api/api-error";
import { clientFetch } from "@/shared/api/client-fetch";
import type { LinkParticipante } from "@/entities/participante/model/types";

export function useLinkParticipante(participanteId: number) {
  const [link, setLink] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  async function pedir(metodo: "POST" | "PUT"): Promise<boolean> {
    setErro(null);
    try {
      const { token } = await clientFetch<LinkParticipante>(`/api/participantes/${participanteId}/link`, {
        method: metodo,
      });
      setLink(`${window.location.origin}/p/${token}`);
      return true;
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível criar o link. Tente de novo.");
      return false;
    }
  }

  return { link, erro, carregar: () => pedir("POST"), trocar: () => pedir("PUT") };
}
