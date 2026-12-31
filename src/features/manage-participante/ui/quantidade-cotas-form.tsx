"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import type { Participante } from "@/entities/participante/model/types";
import { useManageParticipante } from "../model/use-manage-participante";

const MAXIMO_DE_COTAS = 1000;

type QuantidadeCotasFormProps = {
  participante: Participante;
  onUpdated: (participante: Participante) => void;
};

export function QuantidadeCotasForm({ participante, onUpdated }: QuantidadeCotasFormProps) {
  const { state, updateParticipante } = useManageParticipante(participante.bolao_id);
  const [quantidade, setQuantidade] = useState(participante.quantidade_cotas.toString());
  const alterada = quantidade !== participante.quantidade_cotas.toString();

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!alterada) return;
    const atualizado = await updateParticipante(participante.id, {
      quantidade_cotas: Number(quantidade),
    });
    if (atualizado) {
      setQuantidade(atualizado.quantidade_cotas.toString());
      onUpdated(atualizado);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <Input
        type="number"
        min={1}
        max={MAXIMO_DE_COTAS}
        value={quantidade}
        onChange={(event) => setQuantidade(event.target.value)}
        required
        aria-label={`Quantidade de cotas de ${participante.nome}`}
        className="h-9 w-16 text-center font-semibold"
      />
      {alterada ? null : (
        <span className="text-sm text-muted-foreground">{quantidade === "1" ? "cota" : "cotas"}</span>
      )}
      {alterada ? (
        <Button type="submit" size="sm" disabled={state.status === "loading"}>
          <Check />
          {state.status === "loading" ? "Salvando..." : "Salvar"}
        </Button>
      ) : null}
      {state.status === "error" ? (
        <p className="w-full text-sm text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}
