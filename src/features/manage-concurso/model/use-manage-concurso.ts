"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type {
  ConferenciaConcurso,
  DefinirConcursoInput,
  EncerrarConcursoInput,
  InformarResultadoInput,
} from "@/entities/concurso/model/types";

export type ManageConcursoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success" };

export function useManageConcurso(bolaoId: number) {
  const router = useRouter();
  const [state, setState] = useState<ManageConcursoState>({ status: "idle" });

  async function enviar<T>(caminho: string, init: RequestInit, erroPadrao: string): Promise<T | null> {
    setState({ status: "loading" });
    try {
      const resposta = await clientFetch<T>(`/api/boloes/${bolaoId}/concurso${caminho}`, init);
      setState({ status: "success" });
      router.refresh();
      return resposta;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : erroPadrao,
      });
      return null;
    }
  }

  function conferir(): Promise<ConferenciaConcurso | null> {
    return enviar("/conferir", { method: "POST" }, "Erro ao conferir o concurso.");
  }

  function definir(input: DefinirConcursoInput): Promise<{ concurso_atual: number } | null> {
    return enviar(
      "",
      { method: "PUT", body: JSON.stringify(input) },
      "Erro ao definir o concurso.",
    );
  }

  function encerrar(input: EncerrarConcursoInput): Promise<{ concurso_atual: number } | null> {
    return enviar(
      "/encerrar",
      { method: "POST", body: JSON.stringify(input) },
      "Erro ao abrir o novo concurso.",
    );
  }

  function informarResultado(input: InformarResultadoInput): Promise<{ ok: true } | null> {
    return enviar(
      "/resultado",
      { method: "PUT", body: JSON.stringify(input) },
      "Erro ao salvar o resultado.",
    );
  }

  function apagarResultado(): Promise<{ ok: true } | null> {
    return enviar("/resultado", { method: "DELETE" }, "Erro ao apagar o resultado.");
  }

  return { state, conferir, definir, encerrar, informarResultado, apagarResultado };
}
