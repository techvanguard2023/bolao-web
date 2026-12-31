"use client";

import {
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { Volante } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";

type Celula = { conteudo: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>;

type GradeVolanteProps = {
  volante: Volante;
  rotulo: string;
  className?: string;
  /** No celular, usa menos colunas para o número caber no dedo. */
  paraMarcar?: boolean;
  celula: (numero: string) => Celula;
};

export function numerosDoVolante({ menor, maior }: Volante): string[] {
  return Array.from({ length: maior - menor + 1 }, (_, indice) =>
    (menor + indice).toString().padStart(2, "0"),
  );
}

/** Grade de números com um só ponto de parada no Tab; dentro dela, as setas andam. */
export function GradeVolante({
  volante,
  rotulo,
  className,
  paraMarcar = false,
  celula,
}: GradeVolanteProps) {
  const [foco, setFoco] = useState(0);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const colunas = getComputedStyle(event.currentTarget).gridTemplateColumns.split(" ").length;
    const passo = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -colunas, ArrowDown: colunas }[event.key];
    if (passo === undefined) return;

    event.preventDefault();
    const destino = event.currentTarget.children[foco + passo];
    if (destino instanceof HTMLElement) {
      destino.focus();
    }
  }

  return (
    <div
      role="group"
      aria-label={rotulo}
      onKeyDown={handleKeyDown}
      className={cn(
        "grid grid-cols-[repeat(var(--colunas-celular),minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(var(--colunas),minmax(0,1fr))] sm:gap-1.5",
        className,
      )}
      style={
        {
          "--colunas": volante.colunas,
          "--colunas-celular": paraMarcar ? Math.min(volante.colunas, 7) : volante.colunas,
        } as CSSProperties
      }
    >
      {numerosDoVolante(volante).map((numero, indice) => {
        const { conteudo, className: classe, onFocus, ...props } = celula(numero);
        return (
          <button
            key={numero}
            type="button"
            tabIndex={indice === foco ? 0 : -1}
            {...props}
            onFocus={(event) => {
              setFoco(indice);
              onFocus?.(event);
            }}
            className={cn(
              "flex aspect-square flex-col items-center justify-center rounded-lg font-titulo font-semibold leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:rounded-xl",
              classe,
            )}
          >
            {conteudo}
          </button>
        );
      })}
    </div>
  );
}
