"use client";

import { useEffect, useRef } from "react";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";

const DURACAO = 450;

/** Dinheiro que corre do valor antigo ao novo quando muda. Na primeira vez já aparece pronto. */
export function ValorVivo({ valor }: { valor: number }) {
  const elemento = useRef<HTMLSpanElement>(null);
  const mostrado = useRef(valor);

  useEffect(() => {
    const inicio = mostrado.current;
    const alvo = elemento.current;
    if (inicio === valor || alvo === null) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mostrado.current = valor;
      return;
    }

    const comeco = performance.now();
    let quadro = requestAnimationFrame(function avancar(agora) {
      const progresso = Math.min(Math.max((agora - comeco) / DURACAO, 0), 1);
      mostrado.current = progresso === 1 ? valor : inicio + (valor - inicio) * (1 - (1 - progresso) ** 4);
      alvo.textContent = formatarMoeda(mostrado.current);
      if (progresso < 1) quadro = requestAnimationFrame(avancar);
    });

    return () => cancelAnimationFrame(quadro);
  }, [valor]);

  return <span ref={elemento}>{formatarMoeda(valor)}</span>;
}
