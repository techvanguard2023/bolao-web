"use client";

import { useMemo, useState } from "react";
import type { EstatisticasLoteria, NumeroEstatistica } from "@/entities/loteria/model/types";
import type { Volante } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { Bola } from "@/shared/ui/bola";
import { GradeVolante } from "@/shared/ui/grade-volante";
import { TabelaDoGrafico } from "./tabela-do-grafico";

const DESTAQUES = 6;

/** Do que menos ao que mais. O salto antes do último mantém o número legível em todos. */
const TONS = [
  "bg-primary/[0.06]",
  "bg-primary/[0.16]",
  "bg-primary/[0.28]",
  "bg-primary/[0.42]",
  "bg-primary text-primary-foreground",
];

type Medida = "vezes" | "atraso";

const MEDIDAS: { valor: Medida; rotulo: string }[] = [
  { valor: "vezes", rotulo: "Mais sorteados" },
  { valor: "atraso", rotulo: "Há mais tempo sem sair" },
];

export function MapaDeNumeros({
  estatisticas: { numeros, media },
  volante,
}: {
  estatisticas: EstatisticasLoteria;
  volante: Volante;
}) {
  const [medida, setMedida] = useState<Medida>("vezes");
  const ranking = useMemo(() => [...numeros].sort((a, b) => b[medida] - a[medida]), [numeros, medida]);
  const porNumero = useMemo(() => new Map(numeros.map((item) => [item.numero, item])), [numeros]);
  const [apontado, setApontado] = useState<string | null>(null);

  const maior = ranking[0]?.[medida] ?? 0;
  const menor = ranking.at(-1)?.[medida] ?? 0;
  const escolhido = (apontado !== null && porNumero.get(apontado)) || ranking[0];

  function tomDe(item: NumeroEstatistica): string {
    const posicao = maior === menor ? 0 : (item[medida] - menor) / (maior - menor);
    return TONS[Math.min(Math.floor(posicao * TONS.length), TONS.length - 1)] ?? "";
  }

  if (!escolhido) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className={cn(volante.colunas < 8 && "max-w-md")}>
        <div role="group" aria-label="O que o mapa mostra" className="mb-4 flex flex-wrap gap-1">
          {MEDIDAS.map(({ valor, rotulo }) => (
            <button
              key={valor}
              type="button"
              aria-pressed={medida === valor}
              onClick={() => {
                setMedida(valor);
                setApontado(null);
              }}
              className={cn(
                "h-9 rounded-full px-4 text-sm font-semibold transition-[transform,background-color,color] duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.97]",
                medida === valor ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {rotulo}
            </button>
          ))}
        </div>

        <GradeVolante
          volante={volante}
          rotulo="Números da loteria. Use as setas para andar."
          celula={(numero) => {
            const item = porNumero.get(numero);
            return {
              "aria-label": item
                ? `${numero}: saiu ${item.vezes} vezes, há ${item.atraso} concursos sem sair`
                : numero,
              "aria-pressed": escolhido.numero === numero,
              onPointerEnter: () => setApontado(numero),
              onFocus: () => setApontado(numero),
              onClick: () => setApontado(numero),
              className: cn(
                "transition-[background-color,color] duration-200",
                item ? tomDe(item) : "bg-muted",
                escolhido.numero === numero && "ring-2 ring-foreground ring-offset-2 ring-offset-card",
              ),
              conteudo: (
                <>
                  <span className="text-sm sm:text-lg">{numero}</span>
                  <span className="mt-1 hidden font-sans text-xs font-medium sm:block">
                    {item?.[medida]}
                  </span>
                </>
              ),
            };
          }}
        />

        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <span>{menor}</span>
          <span className="flex gap-1" aria-hidden>
            {TONS.map((tom) => (
              <span key={tom} className={cn("h-3 w-7 rounded-full", tom)} />
            ))}
          </span>
          <span>
            {maior} {medida === "vezes" ? "vezes" : "concursos"}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-7 lg:pt-[3.25rem]">
        <div className="flex items-center gap-5">
          <span className="flex size-24 shrink-0 items-center justify-center rounded-full bg-primary font-titulo text-5xl font-extrabold text-primary-foreground">
            {escolhido.numero}
          </span>
          <div>
            <p className="font-titulo text-2xl font-bold">
              Saiu {escolhido.vezes.toLocaleString("pt-BR")} {escolhido.vezes === 1 ? "vez" : "vezes"}
            </p>
            <p className="text-sm text-muted-foreground">
              A média é {media.toLocaleString("pt-BR")}. {descreverAtraso(escolhido.atraso)}
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-titulo text-lg font-bold">
            {medida === "vezes" ? "Os que mais saíram" : "Os que não saem há mais tempo"}
          </h3>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-3">
            {ranking.slice(0, DESTAQUES).map((item) => (
              <li key={item.numero} className="flex items-center gap-3">
                <Bola numero={item.numero} size="md" />
                <span className="text-sm font-medium">
                  {item[medida]} {medida === "vezes" ? "vezes" : "concursos"}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <TabelaDoGrafico
          colunas={["Número", "Vezes sorteado", "Concursos sem sair"]}
          linhas={ranking.map(({ numero, vezes, atraso }) => [numero, vezes, atraso])}
        />
      </div>
    </div>
  );
}

function descreverAtraso(atraso: number): string {
  if (atraso === 0) return "Saiu no último concurso.";
  return `Não sai há ${atraso} ${atraso === 1 ? "concurso" : "concursos"}.`;
}
