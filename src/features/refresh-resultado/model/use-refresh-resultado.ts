"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";

export type RefreshResultadoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success"; data: ResultadoLoteria };

export function useRefreshResultado(modalidade: string) {
  const router = useRouter();
  const [state, setState] = useState<RefreshResultadoState>({ status: "idle" });

  async function refresh(): Promise<void> {
    setState({ status: "loading" });
    try {
      const resultado = await clientFetch<ResultadoLoteria>(
        `/api/loterias/${modalidade}/resultado/atualizar`,
        { method: "POST" },
      );
      setState({ status: "success", data: resultado });
      router.refresh();
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao atualizar o resultado.",
      });
    }
  }

  return { state, refresh };
}
