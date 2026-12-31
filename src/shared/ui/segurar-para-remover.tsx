"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/shared/lib/cn";

const TEMPO = 1200;

type SegurarParaRemoverProps = {
  /** O que será removido, para leitores de tela. */
  alvo: string;
  onRemover: () => void;
  disabled?: boolean;
};

/** Remove só depois de o botão ficar pressionado, para um toque errado não apagar nada. */
export function SegurarParaRemover({ alvo, onRemover, disabled }: SegurarParaRemoverProps) {
  const [segurando, setSegurando] = useState(false);
  const [dica, setDica] = useState(false);
  const cronometro = useRef<number | undefined>(undefined);
  const cronometroDica = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(cronometro.current);
      window.clearTimeout(cronometroDica.current);
    },
    [],
  );

  function comecar(): void {
    if (disabled || cronometro.current !== undefined) return;
    setSegurando(true);
    cronometro.current = window.setTimeout(() => {
      cronometro.current = undefined;
      setSegurando(false);
      onRemover();
    }, TEMPO);
  }

  function soltar(): void {
    if (cronometro.current === undefined) return;
    window.clearTimeout(cronometro.current);
    cronometro.current = undefined;
    setSegurando(false);
    setDica(true);
    window.clearTimeout(cronometroDica.current);
    cronometroDica.current = window.setTimeout(() => setDica(false), 1800);
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (!event.repeat) comecar();
  }

  const rotulo = segurando ? "Segure..." : dica ? "Segure para remover" : "Remover";
  const classes = "flex h-9 items-center gap-1.5 whitespace-nowrap px-3 text-sm font-medium [&_svg]:size-4";

  return (
    <button
      type="button"
      aria-label={`Segurar para remover ${alvo}`}
      disabled={disabled}
      onPointerDown={(event) => {
        if (event.button === 0) comecar();
      }}
      onPointerUp={soltar}
      onPointerLeave={soltar}
      onPointerCancel={soltar}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={handleKeyDown}
      onKeyUp={soltar}
      onBlur={soltar}
      className={cn(
        "relative touch-manipulation select-none overflow-hidden rounded-full text-destructive transition-[transform,background-color] duration-150 ease-out hover:bg-destructive/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-destructive disabled:opacity-50",
        segurando && "scale-[0.97]",
      )}
    >
      <span className={classes}>
        <Trash2 />
        {rotulo}
      </span>
      <span
        aria-hidden
        className={cn("absolute inset-0 bg-destructive text-destructive-foreground", classes)}
        style={{
          clipPath: segurando ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          transition: segurando ? `clip-path ${TEMPO}ms linear` : "clip-path 200ms var(--ease-out)",
        }}
      >
        <Trash2 />
        {rotulo}
      </span>
    </button>
  );
}
