"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useManageJogo } from "../model/use-manage-jogo";
import type { Jogo } from "@/entities/jogo/model/types";

export function AddJogoForm({
  bolaoId,
  onCreated,
}: {
  bolaoId: number;
  onCreated: (jogo: Jogo) => void;
}) {
  const { state, createJogo } = useManageJogo(bolaoId);
  const [numeros, setNumeros] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const jogo = await createJogo({ numeros });
    if (jogo) {
      onCreated(jogo);
      setNumeros("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
      <Input
        placeholder="Ex: 02, 11, 23, 34, 45, 59"
        value={numeros}
        onChange={(event) => setNumeros(event.target.value)}
        required
        className="max-w-sm"
      />
      <Button type="submit" disabled={state.status === "loading"}>
        {state.status === "loading" ? "Adicionando..." : "Adicionar jogo"}
      </Button>
      {state.status === "error" ? (
        <p className="w-full text-sm text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}
