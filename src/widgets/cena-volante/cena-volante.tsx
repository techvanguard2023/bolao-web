import type { ReactNode } from "react";
import Link from "next/link";
import { Marca } from "@/shared/ui/marca";

/** Exemplo de aposta, na ordem em que a caneta marca. */
const MARCADOS = ["08", "23", "35", "17", "52", "46"];
const NUMEROS = Array.from({ length: 60 }, (_, indice) => (indice + 1).toString().padStart(2, "0"));

/** A tela de entrada: um volante enorme sendo preenchido uma única vez. */
export function CenaVolante({ children }: { children: ReactNode }) {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-primary text-primary-foreground">
      <div className="conteudo py-6">
        <Link href="/" className="inline-block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Marca />
        </Link>
      </div>
      <div className="conteudo flex flex-1 items-center pb-20 pt-4">
        <div className="relative z-10 w-full max-w-md">{children}</div>
      </div>
      <div
        aria-hidden
        className="absolute left-[46%] top-1/2 -z-10 hidden w-[62rem] -translate-y-1/2 -rotate-6 grid-cols-10 gap-3 lg:grid xl:left-[50%]"
      >
        {NUMEROS.map((numero) => {
          const ordem = MARCADOS.indexOf(numero);
          return (
            <span
              key={numero}
              className="relative flex aspect-square items-center justify-center rounded-2xl border-2 border-white/20 font-titulo text-3xl font-bold text-white/45"
            >
              {numero}
              {ordem >= 0 ? (
                <span
                  className="numero-marca absolute -inset-0.5 flex items-center justify-center rounded-2xl bg-sol text-foreground"
                  style={{ animationDelay: `${300 + Math.round(1100 * (1 - 0.78 ** ordem))}ms` }}
                >
                  {numero}
                </span>
              ) : null}
            </span>
          );
        })}
      </div>
    </main>
  );
}
