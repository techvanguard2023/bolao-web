"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { useRegisterCota } from "../model/use-register-cota";
import type { Cota } from "@/entities/cota/model/types";
import type { Participante } from "@/entities/participante/model/types";

type RegisterCotaFormProps = {
  bolaoId: number;
  participantes: Participante[];
  onRegistered: (cota: Cota) => void;
};

export function RegisterCotaForm({ bolaoId, participantes, onRegistered }: RegisterCotaFormProps) {
  const { state, registerCota } = useRegisterCota(bolaoId);
  const [participanteEscolhido, setParticipanteEscolhido] = useState<string | null>(null);
  const participanteId = participanteEscolhido ?? participantes[0]?.id.toString() ?? "";
  const [valor, setValor] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const cota = await registerCota({
      participante_id: participanteId ? Number(participanteId) : null,
      valor: Number(valor),
      data_pagamento: new Date().toISOString(),
    });
    if (cota) {
      onRegistered(cota);
      setValor("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="participante_id">Participante</Label>
        <Select value={participanteId} onValueChange={setParticipanteEscolhido}>
          <SelectTrigger id="participante_id" className="w-56">
            <SelectValue placeholder="Nenhum participante" />
          </SelectTrigger>
          <SelectContent>
            {participantes.map((participante) => (
              <SelectItem key={participante.id} value={participante.id.toString()}>
                {participante.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="valor">Valor pago (R$)</Label>
        <Input
          id="valor"
          type="number"
          step="0.01"
          min="0"
          value={valor}
          onChange={(event) => setValor(event.target.value)}
          required
          className="max-w-32"
        />
      </div>

      <Button type="submit" disabled={state.status === "loading" || participantes.length === 0}>
        {state.status === "loading" ? "Registrando..." : "Registrar pagamento"}
      </Button>

      {state.status === "error" ? (
        <p className="w-full text-sm text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}
