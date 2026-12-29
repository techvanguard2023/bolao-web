"use client";

import { useState, type FormEvent } from "react";
import { Pencil } from "lucide-react";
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
import { Label } from "@/shared/ui/label";
import type { Participante } from "@/entities/participante/model/types";
import { useManageParticipante } from "../model/use-manage-participante";

type EditParticipanteDialogProps = {
  participante: Participante;
  onUpdated: (participante: Participante) => void;
};

export function EditParticipanteDialog({ participante, onUpdated }: EditParticipanteDialogProps) {
  const { state, updateParticipante } = useManageParticipante(participante.bolao_id);
  const [aberto, setAberto] = useState(false);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  function handleOpenChange(abrir: boolean): void {
    setNome(participante.nome);
    setTelefone(participante.telefone ?? "");
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const atualizado = await updateParticipante(participante.id, {
      nome,
      telefone: telefone.trim() === "" ? null : telefone,
    });
    if (atualizado) {
      onUpdated(atualizado);
      setAberto(false);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Pencil />
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar participante</DialogTitle>
          <DialogDescription>Os pagamentos e as cotas continuam os mesmos.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="editar_nome">Nome</Label>
            <Input
              id="editar_nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="editar_telefone">Telefone (opcional)</Label>
            <Input
              id="editar_telefone"
              value={telefone}
              onChange={(event) => setTelefone(event.target.value)}
            />
          </div>
          {state.status === "error" ? (
            <p className="text-sm text-destructive">{state.error}</p>
          ) : null}
          <DialogFooter>
            <Button type="submit" disabled={state.status === "loading"}>
              {state.status === "loading" ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
