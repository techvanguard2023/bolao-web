"use client";

import { useState } from "react";
import { abertoComoApp, ehIos } from "@/shared/lib/aparelho";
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
      await entregarArquivo(await response.blob(), nome ?? `${relatorio}.pdf`);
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

/** O app instalado no iPhone não tem onde mostrar downloads: lá, abre o menu Compartilhar. */
async function entregarArquivo(conteudo: Blob, nome: string): Promise<void> {
  const dados = { files: [new File([conteudo], nome, { type: "application/pdf" })] };

  if (ehIos() && abertoComoApp() && navigator.canShare?.(dados)) {
    try {
      await navigator.share(dados);
      return;
    } catch (error) {
      // Fechar o menu é uma escolha. Outro erro (o PDF demorou e o toque expirou) cai no download comum.
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }

  salvarArquivo(conteudo, nome);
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
