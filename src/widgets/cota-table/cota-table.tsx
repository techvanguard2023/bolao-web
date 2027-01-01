"use client";

import { useMemo, useRef, useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/cn";
import { formatarData } from "@/shared/lib/formatar-data";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { BaixarPdfButton } from "@/features/baixar-pdf/ui/baixar-pdf-button";
import { QuantidadeCotasForm } from "@/features/manage-participante/ui/quantidade-cotas-form";
import { DeleteCotaDialog } from "@/features/register-cota/ui/delete-cota-dialog";
import { EditCotaDialog } from "@/features/register-cota/ui/edit-cota-dialog";
import { PagamentosPendentes } from "@/features/register-cota/ui/pagamentos-pendentes";
import { RegisterCotaForm } from "@/features/register-cota/ui/register-cota-form";
import type { Cota, PagamentoPendente } from "@/entities/cota/model/types";
import type { Participante } from "@/entities/participante/model/types";

export function CotaTable({
  bolaoId,
  cotas: initialCotas,
  participantes: initialParticipantes,
  cotaBase,
  pendentes,
}: {
  bolaoId: number;
  cotaBase: number;
  cotas: Cota[];
  participantes: Participante[];
  pendentes: PagamentoPendente[];
}) {
  const [cotas, setCotas] = useState<Cota[]>(initialCotas);
  const [participantes, setParticipantes] = useState<Participante[]>(initialParticipantes);
  const jaEstavam = useRef(new Set(initialCotas.map(({ id }) => id)));
  const totalDeCotas = participantes.reduce((soma, item) => soma + item.quantidade_cotas, 0);

  const pagoPorParticipante = useMemo(() => {
    const mapa = new Map<number, number>();
    for (const { participante_id, valor } of cotas) {
      if (participante_id !== null) {
        mapa.set(participante_id, (mapa.get(participante_id) ?? 0) + valor);
      }
    }
    return mapa;
  }, [cotas]);

  const nomePorParticipante = useMemo(() => {
    const mapa = new Map<number, string>();
    for (const participante of participantes) {
      mapa.set(participante.id, participante.nome);
    }
    return mapa;
  }, [participantes]);

  function handleRegistered(cota: Cota): void {
    setCotas((current) => [cota, ...current]);
  }

  function handleCotaUpdated(atualizada: Cota): void {
    setCotas((current) => current.map((item) => (item.id === atualizada.id ? atualizada : item)));
  }

  function handleCotaDeleted(id: number): void {
    setCotas((current) => current.filter((item) => item.id !== id));
  }

  function nomeDoParticipante(cota: Cota): string {
    return (cota.participante_id && nomePorParticipante.get(cota.participante_id)) || "—";
  }

  function handleParticipanteUpdated(atualizado: Participante): void {
    setParticipantes((current) =>
      current.map((item) => (item.id === atualizado.id ? atualizado : item)),
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PagamentosPendentes
        bolaoId={bolaoId}
        pendentes={pendentes}
        onConfirmado={handleRegistered}
      />

      <section className="painel p-5 sm:p-6" aria-labelledby="titulo-cotas">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="titulo-cotas" className="font-titulo text-2xl font-bold">
              Quem já pagou
            </h2>
            {participantes.length > 0 ? (
              <p className="text-sm text-muted-foreground">
                {totalDeCotas} {totalDeCotas === 1 ? "cota" : "cotas"}, {formatarMoeda(totalDeCotas * cotaBase)}{" "}
                no total
              </p>
            ) : null}
          </div>
          {participantes.length > 0 || cotas.length > 0 ? (
            <BaixarPdfButton bolaoId={bolaoId} relatorio="pagamentos" descricao="das cotas e pagamentos" />
          ) : null}
        </div>
        {participantes.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            Adicione participantes para definir as cotas.
          </p>
        ) : (
          <ul className="divide-y">
            {participantes.map((participante) => (
              <SituacaoDoParticipante
                key={participante.id}
                participante={participante}
                devido={participante.quantidade_cotas * cotaBase}
                pago={pagoPorParticipante.get(participante.id) ?? 0}
                onUpdated={handleParticipanteUpdated}
              />
            ))}
          </ul>
        )}
      </section>

      <section className="painel p-5 sm:p-6" aria-labelledby="titulo-pagamentos">
        <h2 id="titulo-pagamentos" className="mb-4 font-titulo text-2xl font-bold">
          Pagamentos
        </h2>
        <RegisterCotaForm
          bolaoId={bolaoId}
          participantes={participantes}
          onRegistered={handleRegistered}
        />

        {cotas.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            Nenhum pagamento registrado ainda.
          </p>
        ) : (
          <ul className="mt-5 divide-y border-t">
            {cotas.map((cota) => (
              <li
                key={cota.id}
                className={cn(
                  "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3",
                  !jaEstavam.current.has(cota.id) && "linha-nova",
                )}
              >
                <div className="min-w-0 flex-1 basis-40">
                  <p className="truncate font-semibold">{nomeDoParticipante(cota)}</p>
                  <p className="text-sm text-muted-foreground">
                    {cota.data_pagamento ? formatarData(cota.data_pagamento) : "Sem data"}
                  </p>
                </div>
                <p className="font-titulo text-lg font-bold">{formatarMoeda(cota.valor)}</p>
                <div className="flex gap-1">
                  <EditCotaDialog
                    cota={cota}
                    nomeParticipante={nomeDoParticipante(cota)}
                    onUpdated={handleCotaUpdated}
                  />
                  <DeleteCotaDialog
                    cota={cota}
                    nomeParticipante={nomeDoParticipante(cota)}
                    onDeleted={handleCotaDeleted}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function SituacaoDoParticipante({
  participante,
  devido,
  pago,
  onUpdated,
}: {
  participante: Participante;
  devido: number;
  pago: number;
  onUpdated: (participante: Participante) => void;
}) {
  const falta = Math.round((devido - pago) * 100) / 100;
  const fracao = devido > 0 ? Math.min(pago / devido, 1) : 1;

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 py-3.5 sm:grid-cols-[minmax(0,1.2fr)_9rem_minmax(0,1.5fr)_8.5rem]">
      <p className="truncate font-semibold">{participante.nome}</p>
      <div className="order-3 sm:order-none">
        <QuantidadeCotasForm participante={participante} onUpdated={onUpdated} />
      </div>
      <div className="order-4 min-w-0 sm:order-none">
        <p className="mb-1.5 text-right text-sm text-muted-foreground sm:text-left">
          {formatarMoeda(pago)} de {formatarMoeda(devido)}
        </p>
        <div className="h-2 overflow-hidden rounded-full bg-primary/15" aria-hidden>
          <div
            className="h-full origin-left rounded-full bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${fracao})` }}
          />
        </div>
      </div>
      <p className="text-right text-sm font-semibold">
        {falta > 0 ? `Falta ${formatarMoeda(falta)}` : <Badge>Quitado</Badge>}
      </p>
    </li>
  );
}
