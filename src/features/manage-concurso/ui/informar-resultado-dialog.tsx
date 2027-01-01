"use client";

import { useState, type FormEvent } from "react";
import { PencilLine } from "lucide-react";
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
import { GradeVolante } from "@/shared/ui/grade-volante";
import { cn } from "@/shared/lib/cn";
import type { Volante } from "@/shared/config/modalidades";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";
import { useManageConcurso } from "../model/use-manage-concurso";

type InformarResultadoDialogProps = {
  bolaoId: number;
  concurso: number;
  volante: Volante;
  /** Quantas dezenas saem em cada sorteio. */
  sorteadas: number;
  /** A Dupla-Sena tem dois sorteios por concurso. */
  doisSorteios: boolean;
  /** O que já foi informado, para corrigir. */
  informado: ResultadoLoteria | null;
};

export function InformarResultadoDialog({
  bolaoId,
  concurso,
  volante,
  sorteadas,
  doisSorteios,
  informado,
}: InformarResultadoDialogProps) {
  const { state, informarResultado } = useManageConcurso(bolaoId);
  const [aberto, setAberto] = useState(false);
  const [primeiro, setPrimeiro] = useState<string[]>([]);
  const [segundo, setSegundo] = useState<string[]>([]);

  const completo =
    primeiro.length === sorteadas && (!doisSorteios || segundo.length === sorteadas);

  function handleOpenChange(abrir: boolean): void {
    setPrimeiro(informado?.dezenas ?? []);
    setSegundo(informado?.dezenas_segundo_sorteio ?? []);
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const salvou = await informarResultado({
      concurso,
      dezenas: primeiro.join(", "),
      ...(doisSorteios ? { dezenas_segundo_sorteio: segundo.join(", ") } : {}),
    });
    if (salvou) setAberto(false);
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="tinta">
          <PencilLine />
          {informado ? "Corrigir resultado" : "Informar resultado"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Resultado do concurso {concurso}</DialogTitle>
          <DialogDescription>
            Marque os números sorteados. Vale só para este bolão, e o resultado oficial entra no lugar
            quando a Caixa publicar.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Sorteio
            titulo={doisSorteios ? "1º sorteio" : null}
            volante={volante}
            sorteadas={sorteadas}
            marcadas={primeiro}
            onChange={setPrimeiro}
          />
          {doisSorteios ? (
            <Sorteio
              titulo="2º sorteio"
              volante={volante}
              sorteadas={sorteadas}
              marcadas={segundo}
              onChange={setSegundo}
            />
          ) : null}
          {state.status === "error" ? (
            <p className="text-sm font-medium text-destructive" role="alert">
              {state.error}
            </p>
          ) : null}
          <DialogFooter>
            <Button type="submit" disabled={!completo || state.status === "loading"}>
              {state.status === "loading" ? "Salvando..." : "Salvar e conferir jogos"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Sorteio({
  titulo,
  volante,
  sorteadas,
  marcadas,
  onChange,
}: {
  titulo: string | null;
  volante: Volante;
  sorteadas: number;
  marcadas: string[];
  onChange: (dezenas: string[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold">{titulo}</span>
        <span className="text-muted-foreground" aria-live="polite">
          {marcadas.length} de {sorteadas} marcados
        </span>
      </p>
      <GradeVolante
        volante={volante}
        paraMarcar
        rotulo={`${titulo ?? "Números sorteados"}. Use as setas para andar e a barra de espaço para marcar.`}
        className={cn(volante.colunas < 8 && "max-w-72")}
        celula={(numero) => {
          const marcado = marcadas.includes(numero);
          const cheio = !marcado && marcadas.length >= sorteadas;
          return {
            "aria-pressed": marcado,
            "aria-disabled": cheio,
            onClick: () => {
              if (cheio) return;
              onChange(
                marcado ? marcadas.filter((item) => item !== numero) : [...marcadas, numero].sort(),
              );
            },
            className: cn(
              "border text-sm transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-90",
              marcado
                ? "border-primary bg-primary text-primary-foreground"
                : "border-primary/25 text-primary hover:bg-primary/10",
              cheio && "cursor-not-allowed opacity-40",
            ),
            conteudo: numero,
          };
        }}
      />
    </div>
  );
}
