"use client";

import { useState, type FormEvent } from "react";
import { Users } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import type { Participante } from "@/entities/participante/model/types";
import type { MembroGrupo } from "@/entities/whatsapp/model/types";
import { ErroWhatsapp } from "./erro-whatsapp";
import { useManageWhatsapp } from "../model/use-manage-whatsapp";

type LinhaMembro = Omit<MembroGrupo, "nome"> & { nome: string; marcado: boolean };

type ImportarMembrosDialogProps = {
  bolaoId: number;
  onImported: (participantes: Participante[]) => void;
};

export function ImportarMembrosDialog({ bolaoId, onImported }: ImportarMembrosDialogProps) {
  const { state, listarMembros, importar } = useManageWhatsapp(bolaoId);
  const [aberto, setAberto] = useState(false);
  const [linhas, setLinhas] = useState<LinhaMembro[] | null>(null);
  const [semTelefone, setSemTelefone] = useState(0);

  const carregando = state.status === "loading";
  const disponiveis = (linhas ?? []).filter((linha) => !linha.ja_participa);
  const marcados = disponiveis.filter((linha) => linha.marcado);

  async function buscarMembros(): Promise<void> {
    const grupo = await listarMembros();
    setSemTelefone(grupo?.sem_telefone ?? 0);
    setLinhas(
      grupo?.membros.map((membro) => ({ ...membro, nome: membro.nome ?? "", marcado: false })) ??
        null,
    );
  }

  function handleOpenChange(abrir: boolean): void {
    setAberto(abrir);
    if (abrir) {
      setLinhas(null);
      void buscarMembros();
    }
  }

  function alterar(telefone: string, mudanca: Partial<LinhaMembro>): void {
    setLinhas(
      (atuais) =>
        atuais?.map((linha) => (linha.telefone === telefone ? { ...linha, ...mudanca } : linha)) ??
        null,
    );
  }

  function marcarTodos(marcado: boolean): void {
    setLinhas(
      (atuais) =>
        atuais?.map((linha) => (linha.ja_participa ? linha : { ...linha, marcado })) ?? null,
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const novos = await importar({
      participantes: marcados.map(({ nome, telefone }) => ({ nome: nome.trim(), telefone })),
    });
    if (novos) {
      onImported(novos);
      setAberto(false);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Users />
          Importar do grupo
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Importar membros do grupo</DialogTitle>
          <DialogDescription>
            Marque quem participa do bolão. Dá para corrigir o nome antes de importar.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {linhas ? (
            <>
              {disponiveis.length > 0 ? (
                <label className="flex items-center gap-3 px-3 text-sm font-medium">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-primary"
                    checked={marcados.length === disponiveis.length}
                    onChange={(event) => marcarTodos(event.target.checked)}
                  />
                  Selecionar todos ({disponiveis.length})
                </label>
              ) : null}
              <div className="max-h-80 overflow-y-auto rounded-md border">
                {linhas.length === 0 ? (
                  <p className="p-4 text-center text-sm text-muted-foreground">
                    Nenhum membro com número visível.
                  </p>
                ) : (
                  linhas.map((linha) => (
                    <div
                      key={linha.telefone}
                      className="flex items-center gap-3 border-b px-3 py-2 text-sm last:border-b-0"
                    >
                      <input
                        type="checkbox"
                        aria-label={`Importar ${linha.nome || linha.telefone}`}
                        className="h-4 w-4 shrink-0 accent-primary"
                        checked={linha.marcado}
                        disabled={linha.ja_participa}
                        onChange={(event) => alterar(linha.telefone, { marcado: event.target.checked })}
                      />
                      {linha.ja_participa ? (
                        <span className="min-w-0 flex-1 truncate text-muted-foreground">
                          {linha.nome || "Sem nome"} (já participa)
                        </span>
                      ) : (
                        <Input
                          aria-label={`Nome de ${linha.telefone}`}
                          placeholder="Informe o nome"
                          className="h-8 flex-1"
                          value={linha.nome}
                          maxLength={255}
                          required={linha.marcado}
                          onChange={(event) => alterar(linha.telefone, { nome: event.target.value })}
                        />
                      )}
                      <span className="shrink-0 tabular-nums text-muted-foreground">
                        {linha.telefone}
                      </span>
                    </div>
                  ))
                )}
              </div>
              {semTelefone > 0 ? (
                <p className="text-sm text-muted-foreground">
                  {semTelefone === 1
                    ? "1 membro não aparece porque o WhatsApp oculta o número dele."
                    : `${semTelefone} membros não aparecem porque o WhatsApp oculta o número deles.`}
                </p>
              ) : null}
            </>
          ) : carregando ? (
            <p className="py-6 text-center text-sm text-muted-foreground">Buscando membros...</p>
          ) : null}

          <ErroWhatsapp state={state} />

          <DialogFooter>
            {linhas ? (
              <Button type="submit" disabled={carregando || marcados.length === 0}>
                {marcados.length === 0 ? "Importar" : `Importar ${marcados.length}`}
              </Button>
            ) : (
              <Button type="button" onClick={buscarMembros} disabled={carregando}>
                Tentar de novo
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
