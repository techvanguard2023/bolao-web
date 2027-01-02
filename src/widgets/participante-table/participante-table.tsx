"use client";

import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import { cn } from "@/shared/lib/cn";
import { BaixarPdfButton } from "@/features/baixar-pdf/ui/baixar-pdf-button";
import { AddParticipanteForm } from "@/features/manage-participante/ui/add-participante-form";
import { EditParticipanteDialog } from "@/features/manage-participante/ui/edit-participante-dialog";
import { LinkParticipanteDialog } from "@/features/manage-participante/ui/link-participante-dialog";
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
  const jaEstavam = useRef(new Set(initialParticipantes.map(({ id }) => id)));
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

  async function handleDelete(id: number): Promise<boolean> {
    const ok = await deleteParticipante(id);
    if (ok) {
      setParticipantes((current) => current.filter((item) => item.id !== id));
    }
    return ok;
  }

  const carregando = state.status === "loading";

  return (
    <section className="painel p-5 sm:p-6" aria-labelledby="titulo-participantes">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 id="titulo-participantes" className="font-titulo text-2xl font-bold">
          {participantes.length === 0
            ? "Participantes"
            : `${participantes.length} ${participantes.length === 1 ? "participante" : "participantes"}`}
        </h2>
        <div className="flex flex-wrap items-start gap-2">
          {participantes.length > 0 ? (
            <BaixarPdfButton bolaoId={bolaoId} relatorio="participantes" descricao="dos participantes" />
          ) : null}
          {temGrupo ? (
            <ImportarMembrosDialog
              bolaoId={bolaoId}
              onImported={(novos) => setParticipantes((current) => [...current, ...novos])}
            />
          ) : null}
        </div>
      </div>

      <AddParticipanteForm bolaoId={bolaoId} onCreated={handleCreated} />

      {state.status === "error" ? (
        <p className="mt-4 text-sm font-medium text-destructive">{state.error}</p>
      ) : null}

      {participantes.length === 0 ? (
        <p className="py-14 text-center text-muted-foreground">
          Adicione a primeira pessoa pelo nome
          {temGrupo ? " ou importe os membros do grupo do WhatsApp" : ""}.
        </p>
      ) : (
        <ul className="mt-5 divide-y border-t">
          {participantes.map((participante) => (
            <li
              key={participante.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3",
                !jaEstavam.current.has(participante.id) && "linha-nova",
              )}
            >
              <div className="min-w-0 flex-1 basis-52">
                <p className="flex items-center gap-2 font-semibold">
                  <span className={cn("truncate", !participante.ativo && "text-muted-foreground")}>
                    {participante.nome}
                  </span>
                  {participante.ativo ? null : <Badge variant="secondary">Inativo</Badge>}
                </p>
                <p className="text-sm text-muted-foreground">
                  {participante.telefone ?? "Sem telefone"}
                </p>
              </div>
              <div className="-ml-3 flex flex-wrap items-center gap-1 sm:ml-0">
                {participante.ativo ? <LinkParticipanteDialog participante={participante} /> : null}
                <EditParticipanteDialog participante={participante} onUpdated={handleUpdated} />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => void handleToggleAtivo(participante)}
                  disabled={carregando}
                >
                  {participante.ativo ? "Desativar" : "Ativar"}
                </Button>
                <ConfirmarExclusaoDialog
                  titulo={`Remover ${participante.nome}?`}
                  descricao="Os pagamentos já registrados continuam no arrecadado, mas sem o nome. Avisos de pagamento ainda não confirmados são apagados. Não dá para desfazer: para só tirar a pessoa dos próximos concursos, use Desativar."
                  acao="Remover participante"
                  erro={state.status === "error" ? state.error : null}
                  onConfirmar={() => handleDelete(participante.id)}
                >
                  <Button
                    size="sm"
                    variant="perigo"
                    disabled={carregando}
                    aria-label={`Remover ${participante.nome}`}
                  >
                    <Trash2 />
                    Remover
                  </Button>
                </ConfirmarExclusaoDialog>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
