"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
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

  function renderSituacao(falta: number) {
    return falta > 0 ? (
      <span>Falta {formatarMoeda(falta)}</span>
    ) : (
      <Badge>Quitado</Badge>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <PagamentosPendentes
        bolaoId={bolaoId}
        pendentes={pendentes}
        onConfirmado={handleRegistered}
      />

      <h2 className="text-sm font-semibold">Cotas por participante</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Participante</TableHead>
            <TableHead>Cotas</TableHead>
            <TableHead>Valor a pagar</TableHead>
            <TableHead>Pago</TableHead>
            <TableHead>Situação</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {participantes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">
                Adicione participantes para definir as cotas.
              </TableCell>
            </TableRow>
          ) : (
            participantes.map((participante) => {
              const devido = participante.quantidade_cotas * cotaBase;
              const pago = pagoPorParticipante.get(participante.id) ?? 0;
              return (
                <TableRow key={participante.id}>
                  <TableCell>{participante.nome}</TableCell>
                  <TableCell>
                    <QuantidadeCotasForm
                      participante={participante}
                      onUpdated={handleParticipanteUpdated}
                    />
                  </TableCell>
                  <TableCell>{formatarMoeda(devido)}</TableCell>
                  <TableCell>{formatarMoeda(pago)}</TableCell>
                  <TableCell>{renderSituacao(Math.round((devido - pago) * 100) / 100)}</TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
      {participantes.length > 0 ? (
        <p className="text-right text-sm text-muted-foreground">
          Total: <span className="font-semibold text-foreground">{totalDeCotas}</span>{" "}
          {totalDeCotas === 1 ? "cota" : "cotas"} ·{" "}
          <span className="font-semibold text-foreground">
            {formatarMoeda(totalDeCotas * cotaBase)}
          </span>
        </p>
      ) : null}

      <h2 className="mt-4 text-sm font-semibold">Pagamentos</h2>
      <RegisterCotaForm bolaoId={bolaoId} participantes={participantes} onRegistered={handleRegistered} />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Participante</TableHead>
            <TableHead>Valor</TableHead>
            <TableHead>Data do pagamento</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cotas.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                Nenhum pagamento registrado ainda.
              </TableCell>
            </TableRow>
          ) : (
            cotas.map((cota) => (
              <TableRow key={cota.id}>
                <TableCell>{nomeDoParticipante(cota)}</TableCell>
                <TableCell>{formatarMoeda(cota.valor)}</TableCell>
                <TableCell>
                  {cota.data_pagamento
                    ? new Date(cota.data_pagamento).toLocaleDateString("pt-BR")
                    : "—"}
                </TableCell>
                <TableCell className="flex justify-end gap-2 text-right">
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
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
