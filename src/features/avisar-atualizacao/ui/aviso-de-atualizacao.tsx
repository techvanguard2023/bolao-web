"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { useVersaoNova } from "../model/use-versao-nova";

/** Avisa em vez de recarregar sozinho, para ninguém perder o que está digitando. */
export function AvisoDeAtualizacao() {
  const versaoNova = useVersaoNova();
  const [adiada, setAdiada] = useState<string | null>(null);
  const [atualizando, setAtualizando] = useState(false);
  const visivel = versaoNova !== null && versaoNova !== adiada;

  function handleAtualizar(): void {
    setAtualizando(true);
    // As páginas nunca ficam guardadas no aparelho: recarregar já traz a versão publicada.
    window.location.reload();
  }

  return (
    // A região existe sempre: o leitor de tela só anuncia o que entra em uma que já estava lá.
    <div
      role="status"
      className="fixed inset-x-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 sm:left-auto sm:right-5 sm:bottom-5 sm:w-96 print:hidden"
    >
      {visivel ? (
        <div className="aviso-sobe rounded-2xl border bg-card p-5 text-card-foreground shadow-xl">
          <div className="flex items-start gap-3">
            <RefreshCw className={cn("mt-0.5 size-5 shrink-0 text-primary", atualizando && "animate-spin")} />
            <div className="min-w-0">
              <p className="font-titulo text-lg font-bold leading-tight">Nova versão disponível</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Atualize para usar a versão mais recente do Bolão. Leva só um instante.
              </p>
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => setAdiada(versaoNova)} disabled={atualizando}>
              Depois
            </Button>
            <Button size="sm" onClick={handleAtualizar} disabled={atualizando}>
              {atualizando ? "Atualizando..." : "Atualizar agora"}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
