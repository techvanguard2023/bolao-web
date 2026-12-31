"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useManageParticipante } from "../model/use-manage-participante";
import type { Participante } from "@/entities/participante/model/types";

type AddParticipanteFormProps = {
  bolaoId: number;
  onCreated: (participante: Participante) => void;
};

export function AddParticipanteForm({ bolaoId, onCreated }: AddParticipanteFormProps) {
  const { state, createParticipante } = useManageParticipante(bolaoId);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const participante = await createParticipante({
      nome,
      telefone: telefone.trim() === "" ? null : telefone,
    });
    if (participante) {
      onCreated(participante);
      setNome("");
      setTelefone("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
      <Input
        aria-label="Nome do participante"
        placeholder="Nome do participante"
        value={nome}
        onChange={(event) => setNome(event.target.value)}
        required
        className="sm:max-w-xs"
      />
      <Input
        aria-label="Telefone (opcional)"
        placeholder="Telefone (opcional)"
        value={telefone}
        onChange={(event) => setTelefone(event.target.value)}
        className="sm:max-w-xs"
      />
      <Button type="submit" disabled={state.status === "loading"}>
        {state.status === "loading" ? "Adicionando..." : "Adicionar"}
      </Button>
      {state.status === "error" ? (
        <p className="w-full text-sm text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}
