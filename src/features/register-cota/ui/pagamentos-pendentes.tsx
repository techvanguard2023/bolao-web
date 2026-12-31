"use client";

import { Check, X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { Cota, PagamentoPendente } from "@/entities/cota/model/types";
import { useRegisterCota } from "../model/use-register-cota";

type PagamentosPendentesProps = {
  bolaoId: number;
  pendentes: PagamentoPendente[];
  onConfirmado: (cota: Cota) => void;
};

export function PagamentosPendentes({ bolaoId, pendentes, onConfirmado }: PagamentosPendentesProps) {
  const { state, confirmarPendente, recusarPendente } = useRegisterCota(bolaoId);

  if (pendentes.length === 0 && state.status !== "error") return null;

  async function handleConfirmar(id: number): Promise<void> {
    const cota = await confirmarPendente(id);
    if (cota) onConfirmado(cota);
  }

  return (
    <section className="painel flex flex-col gap-3 p-5 ring-2 ring-sol sm:p-6" aria-labelledby="titulo-pendentes">
      <div>
        <h2 id="titulo-pendentes" className="font-titulo text-2xl font-bold">
          Avisos de pagamento do WhatsApp
        </h2>
        <p className="text-sm text-muted-foreground">
          Confira se o dinheiro chegou. Só entra no arrecadado o que você confirmar.
        </p>
      </div>
      <ul className="flex flex-col divide-y">
        {pendentes.map((pagamento) => (
          <li key={pagamento.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm">
            <span className="min-w-40 flex-1 text-base font-semibold">{pagamento.participante_nome}</span>
            <span className="font-titulo text-lg font-bold">{formatarMoeda(pagamento.valor)}</span>
            <span className="text-muted-foreground">
              {new Date(pagamento.created_at).toLocaleString("pt-BR", {
                dateStyle: "short",
                timeStyle: "short",
                timeZone: "America/Sao_Paulo",
              })}
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => handleConfirmar(pagamento.id)}
                disabled={state.status === "loading"}
                aria-label={`Confirmar pagamento de ${pagamento.participante_nome}`}
              >
                <Check />
                Confirmar
              </Button>
              <ConfirmarExclusaoDialog
                titulo={`Recusar o pagamento de ${pagamento.participante_nome}?`}
                descricao={`O aviso de ${formatarMoeda(pagamento.valor)} é apagado e não entra no arrecadado. Não dá para desfazer.`}
                acao="Recusar pagamento"
                erro={state.status === "error" ? state.error : null}
                onConfirmar={() => recusarPendente(pagamento.id)}
              >
                <Button
                  size="sm"
                  variant="outline"
                  disabled={state.status === "loading"}
                  aria-label={`Recusar pagamento de ${pagamento.participante_nome}`}
                >
                  <X />
                  Recusar
                </Button>
              </ConfirmarExclusaoDialog>
            </div>
          </li>
        ))}
      </ul>
      {state.status === "error" ? <p className="text-sm text-destructive">{state.error}</p> : null}
    </section>
  );
}
