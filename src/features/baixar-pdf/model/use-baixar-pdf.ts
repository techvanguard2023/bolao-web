"use client";

import { useState } from "react";
import { ApiError, extractErrorMessage, lerCorpo } from "@/shared/api/api-error";

export type Relatorio = "historico" | "jogos" | "pagamentos" | "participantes";

type BaixarPdfState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string };

export function useBaixarPdf(bolaoId: number, relatorio: Relatorio) {
  const [state, setState] = useState<BaixarPdfState>({ status: "idle" });

  async function baixar(): Promise<void> {
    setState({ status: "loading" });
    try {
      const response = await fetch(`/api/boloes/${bolaoId}/pdf/${relatorio}`);
      if (!response.ok) {
        const body = await lerCorpo(response);
        throw new ApiError(
          extractErrorMessage(body, "Não foi possível gerar o PDF. Tente de novo em instantes."),
          response.status,
          body,
        );
      }
      const nome = /filename="?([^";]+)/.exec(response.headers.get("Content-Disposition") ?? "")?.[1];
      salvarArquivo(await response.blob(), nome ?? `${relatorio}.pdf`);
      setState({ status: "idle" });
    } catch (error) {
      setState({
        status: "error",
        error:
          error instanceof ApiError
            ? error.message
            : "Não foi possível baixar o PDF. Confira sua conexão e tente de novo.",
      });
    }
  }

  return { state, baixar };
}

function salvarArquivo(arquivo: Blob, nome: string): void {
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");
  link.href = url;
  link.download = nome;
  document.body.append(link);
  link.click();
  link.remove();
  // O navegador ainda pode estar lendo o arquivo logo após o clique.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
