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
import type { Cota } from "@/entities/cota/model/types";
import { useRegisterCota } from "../model/use-register-cota";

type EditCotaDialogProps = {
  cota: Cota;
  nomeParticipante: string;
  onUpdated: (cota: Cota) => void;
};

export function EditCotaDialog({ cota, nomeParticipante, onUpdated }: EditCotaDialogProps) {
  const { state, updateCota } = useRegisterCota(cota.bolao_id);
  const [aberto, setAberto] = useState(false);
  const [valor, setValor] = useState("");

  function handleOpenChange(abrir: boolean): void {
    setValor(cota.valor.toString());
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const atualizada = await updateCota(cota.id, { valor: Number(valor) });
    if (atualizada) {
      onUpdated(atualizada);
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
          <DialogTitle>Editar pagamento</DialogTitle>
          <DialogDescription>Participante: {nomeParticipante}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="editar_valor">Valor pago (R$)</Label>
            <Input
              id="editar_valor"
              type="number"
              step="0.01"
              min="0.01"
              value={valor}
              onChange={(event) => setValor(event.target.value)}
              required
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
