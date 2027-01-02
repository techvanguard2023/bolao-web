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
import { MarcarDezenas } from "@/shared/ui/marcar-dezenas";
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
          <MarcarDezenas
            titulo={doisSorteios ? "1º sorteio" : null}
            rotulo={doisSorteios ? "1º sorteio" : "Números sorteados"}
            volante={volante}
            quantidade={sorteadas}
            marcadas={primeiro}
            onChange={setPrimeiro}
          />
          {doisSorteios ? (
            <MarcarDezenas
              titulo="2º sorteio"
              rotulo="2º sorteio"
              volante={volante}
              quantidade={sorteadas}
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
