"use client";

import type { Volante } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { GradeVolante } from "./grade-volante";

type MarcarDezenasProps = {
  titulo: string | null;
  /** Nome da grade para leitores de tela. */
  rotulo: string;
  volante: Volante;
  quantidade: number;
  marcadas: string[];
  onChange: (dezenas: string[]) => void;
};

/** Volante para marcar uma quantidade exata de números. */
export function MarcarDezenas({ titulo, rotulo, volante, quantidade, marcadas, onChange }: MarcarDezenasProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold">{titulo}</span>
        <span className="text-muted-foreground" aria-live="polite">
          {marcadas.length} de {quantidade} marcados
        </span>
      </p>
      <GradeVolante
        volante={volante}
        paraMarcar
        rotulo={`${rotulo}. Use as setas para andar e a barra de espaço para marcar.`}
        className={cn(volante.colunas < 8 && "max-w-72")}
        celula={(numero) => {
          const marcado = marcadas.includes(numero);
          const cheio = !marcado && marcadas.length >= quantidade;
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
