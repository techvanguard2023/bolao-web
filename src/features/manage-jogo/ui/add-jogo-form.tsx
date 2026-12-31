"use client";

import { useState, type FormEvent } from "react";
import { Eraser } from "lucide-react";
import type { RegraDaCota } from "@/entities/bolao/model/types";
import type { Jogo } from "@/entities/jogo/model/types";
import type { Aposta } from "@/entities/loteria/model/types";
import type { Volante } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { Button } from "@/shared/ui/button";
import { GradeVolante, numerosDoVolante } from "@/shared/ui/grade-volante";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { useManageJogo } from "../model/use-manage-jogo";

type AddJogoFormProps = {
  bolaoId: number;
  /** Null nas loterias sem dezenas simples: aí os números são só digitados. */
  volante: Volante | null;
  apostas: Aposta[];
  regra: RegraDaCota | null;
  onCreated: (jogo: Jogo) => void;
};

export function AddJogoForm({ bolaoId, volante, apostas, regra, onCreated }: AddJogoFormProps) {
  const { state, createJogo } = useManageJogo(bolaoId);
  const [numeros, setNumeros] = useState("");

  const comGrade = volante !== null && apostas.length > 0;
  const permitidas = regra ? apostas.filter(({ valor }) => valor >= regra.valor_minimo_jogo) : apostas;
  const minimo = permitidas[0]?.quantidade_numeros ?? 0;
  const maximo = apostas.at(-1)?.quantidade_numeros ?? 0;
  const validos = new Set(comGrade ? numerosDoVolante(volante) : []);
  const digitados = numeros.split(/[\s,;-]+/).filter((parte) => parte !== "");
  const marcados = new Set(
    digitados.map((numero) => numero.padStart(2, "0")).filter((numero) => validos.has(numero)),
  );
  const aposta = permitidas.find(({ quantidade_numeros }) => quantidade_numeros === marcados.size);

  function alternar(numero: string): void {
    const novos = new Set(marcados);
    if (!novos.delete(numero)) novos.add(numero);
    setNumeros([...novos].sort().join(", "));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const jogo = await createJogo({ numeros });
    if (jogo) {
      onCreated(jogo);
      setNumeros("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {comGrade ? (
        <GradeVolante
          volante={volante}
          paraMarcar
          rotulo="Volante. Use as setas para andar e a barra de espaço para marcar."
          className={cn(volante.colunas < 8 && "max-w-72")}
          celula={(numero) => {
            const marcado = marcados.has(numero);
            const cheio = !marcado && marcados.size >= maximo;
            return {
              "aria-pressed": marcado,
              "aria-disabled": cheio,
              onClick: () => {
                if (!cheio) alternar(numero);
              },
              className: cn(
                "border text-sm transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-90 sm:text-base",
                marcado
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary/25 text-primary hover:bg-primary/10",
                cheio && "cursor-not-allowed opacity-40",
              ),
              conteudo: numero,
            };
          }}
        />
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="numeros_do_jogo">
          {comGrade ? "Ou digite os números" : "Números do jogo"}
        </Label>
        <div className="flex gap-2">
          <Input
            id="numeros_do_jogo"
            placeholder="Ex: 02, 11, 23"
            value={numeros}
            onChange={(event) => setNumeros(event.target.value)}
            autoComplete="off"
            required
          />
          <Button
            variant="ghost"
            size="icon"
            className="size-10 shrink-0"
            aria-label="Limpar números"
            title="Limpar números"
            onClick={() => setNumeros("")}
            disabled={numeros === ""}
            type="button"
          >
            <Eraser />
          </Button>
        </div>
      </div>

      <Button type="submit" size="lg" disabled={state.status === "loading" || (comGrade && !aposta)}>
        {state.status === "loading"
          ? "Adicionando..."
          : aposta
            ? `Adicionar jogo de ${formatarMoeda(aposta.valor)}`
            : "Adicionar jogo"}
      </Button>
      {comGrade ? (
        <p className="-mt-1 text-center text-sm text-muted-foreground" aria-live="polite">
          {minimo === 0
            ? "Há cotas demais para dividir um jogo desta loteria"
            : descreverMarcacao(marcados.size, minimo, maximo)}
        </p>
      ) : null}

      {state.status === "error" ? (
        <p className="text-sm font-medium text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}

function descreverMarcacao(quantidade: number, minimo: number, maximo: number): string {
  if (quantidade === 0) {
    return minimo === maximo ? `Marque ${minimo} números` : `Marque de ${minimo} a ${maximo} números`;
  }
  const marcados = `${quantidade} ${quantidade === 1 ? "marcado" : "marcados"}`;
  if (quantidade < minimo) {
    const faltam = minimo - quantidade;
    return `${marcados}, ${faltam === 1 ? "falta 1" : `faltam ${faltam}`}`;
  }
  return quantidade > maximo ? `${marcados}, o máximo é ${maximo}` : marcados;
}
