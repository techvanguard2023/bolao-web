"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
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
import { useManageJogo } from "../model/use-manage-jogo";
import type { Jogo } from "@/entities/jogo/model/types";

export function MarcarFeitoDialog({
  jogo,
  disabled,
  onUpdated,
}: {
  jogo: Jogo;
  disabled: boolean;
  onUpdated: (jogo: Jogo) => void;
}) {
  const { state, updateJogo } = useManageJogo(jogo.bolao_id);
  const [aberto, setAberto] = useState(false);
  const [valor, setValor] = useState("");
  const campoId = `valor_pago_${jogo.id}`;

  function handleOpenChange(abrir: boolean): void {
    setValor(jogo.valor?.toFixed(2) ?? "");
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const atualizado = await updateJogo(jogo.id, { valor_pago: Number(valor) });
    if (atualizado) {
      setAberto(false);
      onUpdated(atualizado);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" disabled={disabled}>
          <Check />
          Marcar como feito
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Marcar jogo como feito</DialogTitle>
          <DialogDescription>
            O valor pago sai do dinheiro do bolão. Jogo: {jogo.numeros}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor={campoId}>Valor pago (R$)</Label>
            <Input
              id={campoId}
              type="number"
              min="0.01"
              step="0.01"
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
              {state.status === "loading" ? "Salvando..." : "Marcar como feito"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
