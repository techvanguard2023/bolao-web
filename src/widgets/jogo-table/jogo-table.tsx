"use client";

import { useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { AddJogoForm } from "@/features/manage-jogo/ui/add-jogo-form";
import { GerarJogosForm } from "@/features/manage-jogo/ui/gerar-jogos-form";
import { useManageJogo } from "@/features/manage-jogo/model/use-manage-jogo";
import { NumerosDoJogo, PontosDoJogo } from "@/entities/jogo/ui/jogo-conferido";
import type { Jogo } from "@/entities/jogo/model/types";
import type { Aposta } from "@/entities/loteria/model/types";

export function JogoTable({
  bolaoId,
  jogos: initialJogos,
  apostas,
}: {
  bolaoId: number;
  jogos: Jogo[];
  apostas: Aposta[];
}) {
  const [jogos, setJogos] = useState<Jogo[]>(initialJogos);
  const { state, updateJogo, deleteJogo } = useManageJogo(bolaoId);

  const jogosAtivos = jogos.filter((jogo) => jogo.ativo);
  const valorJogosAtivos = jogosAtivos.reduce((soma, jogo) => soma + (jogo.valor ?? 0), 0);

  function handleCreated(novos: Jogo[]): void {
    setJogos((current) => [...current, ...novos]);
  }

  async function handleToggleAtivo(jogo: Jogo): Promise<void> {
    const atualizado = await updateJogo(jogo.id, { ativo: !jogo.ativo });
    if (atualizado) {
      setJogos((current) => current.map((item) => (item.id === atualizado.id ? atualizado : item)));
    }
  }

  async function handleDelete(id: number): Promise<void> {
    const ok = await deleteJogo(id);
    if (ok) {
      setJogos((current) => current.filter((item) => item.id !== id));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-col gap-3 rounded-lg border p-4">
        <h2 className="text-sm font-semibold">Gerar automaticamente</h2>
        <GerarJogosForm bolaoId={bolaoId} apostas={apostas} onCreated={handleCreated} />
      </section>

      <section className="flex flex-col gap-3 rounded-lg border p-4">
        <h2 className="text-sm font-semibold">Digitar os números</h2>
        <AddJogoForm bolaoId={bolaoId} onCreated={(jogo) => handleCreated([jogo])} />
      </section>

      {state.status === "error" ? <p className="text-sm text-destructive">{state.error}</p> : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Números</TableHead>
            <TableHead>Valor</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Pontos</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jogos.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">
                Nenhum jogo cadastrado ainda.
              </TableCell>
            </TableRow>
          ) : (
            jogos.map((jogo) => (
              <TableRow key={jogo.id}>
                <TableCell>
                  <NumerosDoJogo jogo={jogo} />
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {jogo.valor === null ? "—" : formatarMoeda(jogo.valor)}
                </TableCell>
                <TableCell>
                  <Badge variant={jogo.ativo ? "default" : "secondary"}>
                    {jogo.ativo ? "Ativo" : "Inativo"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <PontosDoJogo jogo={jogo} />
                </TableCell>
                <TableCell className="flex justify-end gap-2 text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleToggleAtivo(jogo)}
                    disabled={state.status === "loading"}
                  >
                    {jogo.ativo ? "Desativar" : "Ativar"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(jogo.id)}
                    disabled={state.status === "loading"}
                  >
                    Remover
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {apostas.length > 0 && jogosAtivos.length > 0 ? (
        <p className="text-right text-sm text-muted-foreground">
          Total para apostar nos jogos ativos ({jogosAtivos.length}):{" "}
          <span className="font-semibold text-foreground">{formatarMoeda(valorJogosAtivos)}</span>
        </p>
      ) : null}
    </div>
  );
}
