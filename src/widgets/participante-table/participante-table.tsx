"use client";

import { useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { AddParticipanteForm } from "@/features/manage-participante/ui/add-participante-form";
import { EditParticipanteDialog } from "@/features/manage-participante/ui/edit-participante-dialog";
import { ImportarMembrosDialog } from "@/features/manage-whatsapp/ui/importar-membros-dialog";
import { useManageParticipante } from "@/features/manage-participante/model/use-manage-participante";
import type { Participante } from "@/entities/participante/model/types";

export function ParticipanteTable({
  bolaoId,
  temGrupo,
  participantes: initialParticipantes,
}: {
  bolaoId: number;
  temGrupo: boolean;
  participantes: Participante[];
}) {
  const [participantes, setParticipantes] = useState<Participante[]>(initialParticipantes);
  const { state, updateParticipante, deleteParticipante } = useManageParticipante(bolaoId);

  function handleCreated(participante: Participante): void {
    setParticipantes((current) => [...current, participante]);
  }

  function handleUpdated(atualizado: Participante): void {
    setParticipantes((current) =>
      current.map((item) => (item.id === atualizado.id ? atualizado : item)),
    );
  }

  async function handleToggleAtivo(participante: Participante): Promise<void> {
    const atualizado = await updateParticipante(participante.id, { ativo: !participante.ativo });
    if (atualizado) {
      handleUpdated(atualizado);
    }
  }

  async function handleDelete(id: number): Promise<void> {
    const ok = await deleteParticipante(id);
    if (ok) {
      setParticipantes((current) => current.filter((item) => item.id !== id));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-64 flex-1">
          <AddParticipanteForm bolaoId={bolaoId} onCreated={handleCreated} />
        </div>
        {temGrupo ? (
          <ImportarMembrosDialog
            bolaoId={bolaoId}
            onImported={(novos) => setParticipantes((current) => [...current, ...novos])}
          />
        ) : null}
      </div>

      {state.status === "error" ? <p className="text-sm text-destructive">{state.error}</p> : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Telefone</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {participantes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                Nenhum participante cadastrado ainda.
              </TableCell>
            </TableRow>
          ) : (
            participantes.map((participante) => (
              <TableRow key={participante.id}>
                <TableCell>{participante.nome}</TableCell>
                <TableCell>{participante.telefone ?? "—"}</TableCell>
                <TableCell>
                  <Badge variant={participante.ativo ? "default" : "secondary"}>
                    {participante.ativo ? "Ativo" : "Inativo"}
                  </Badge>
                </TableCell>
                <TableCell className="flex justify-end gap-2 text-right">
                  <EditParticipanteDialog participante={participante} onUpdated={handleUpdated} />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleToggleAtivo(participante)}
                    disabled={state.status === "loading"}
                  >
                    {participante.ativo ? "Desativar" : "Ativar"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(participante.id)}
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
    </div>
  );
}
