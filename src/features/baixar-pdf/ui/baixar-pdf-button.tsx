"use client";

import { FileDown, Loader2 } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { useBaixarPdf, type Relatorio } from "../model/use-baixar-pdf";

export function BaixarPdfButton({
  bolaoId,
  relatorio,
  descricao,
}: {
  bolaoId: number;
  relatorio: Relatorio;
  /** Completa "Baixar PDF" para quem usa leitor de tela. */
  descricao: string;
}) {
  const { state, baixar } = useBaixarPdf(bolaoId, relatorio);
  const gerando = state.status === "loading";

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <Button variant="outline" size="sm" onClick={() => void baixar()} disabled={gerando}>
        {gerando ? <Loader2 className="animate-spin" /> : <FileDown />}
        {gerando ? "Gerando PDF..." : "Baixar PDF"}
        <span className="sr-only"> {descricao}</span>
      </Button>
      {state.status === "error" ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {state.error}
        </p>
      ) : null}
    </div>
  );
}
