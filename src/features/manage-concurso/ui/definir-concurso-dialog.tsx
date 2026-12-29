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
import { useManageConcurso } from "../model/use-manage-concurso";

export function DefinirConcursoDialog({
  bolaoId,
  concursoAtual,
}: {
  bolaoId: number;
  concursoAtual: number | null;
}) {
  const { state, definir } = useManageConcurso(bolaoId);
  const [aberto, setAberto] = useState(false);
  const [concurso, setConcurso] = useState("");

  function handleOpenChange(abrir: boolean): void {
    setConcurso(concursoAtual?.toString() ?? "");
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (await definir({ concurso: Number(concurso) })) {
      setAberto(false);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" variant={concursoAtual === null ? "default" : "ghost"}>
          <Pencil />
          {concursoAtual === null ? "Definir concurso" : "Corrigir número"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Número do concurso</DialogTitle>
          <DialogDescription>
            Os jogos e pagamentos em andamento acompanham o número. Nada é apagado.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="concurso">Concurso</Label>
            <Input
              id="concurso"
              type="number"
              min={1}
              value={concurso}
              onChange={(event) => setConcurso(event.target.value)}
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
