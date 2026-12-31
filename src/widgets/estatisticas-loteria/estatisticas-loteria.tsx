"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import type { EstatisticasLoteria as Estatisticas } from "@/entities/loteria/model/types";
import { getModalidade } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { MapaDeNumeros } from "./mapa-de-numeros";
import { PremiacoesChart } from "./premiacoes-chart";

/** Com menos concursos que isto, contagem e média não dizem nada. */
const MINIMO_DE_CONCURSOS = 30;

type EstatisticasLoteriaProps = {
  modalidade: string;
  ultimos: number | null;
  estatisticas: Estatisticas | null;
};

export function EstatisticasLoteria({
  modalidade,
  ultimos,
  estatisticas: recebidas,
}: EstatisticasLoteriaProps) {
  const estatisticas =
    recebidas && recebidas.concursos >= MINIMO_DE_CONCURSOS ? recebidas : null;
  const volante = getModalidade(modalidade)?.volante;
  const router = useRouter();
  const [carregando, startTransition] = useTransition();

  function filtrar(periodo: string): void {
    const filtros = new URLSearchParams({ modalidade });
    if (periodo !== "todos") filtros.set("ultimos", periodo);
    startTransition(() => router.replace(`/dashboard?${filtros}`, { scroll: false }));
  }

  return (
    <div
      className={cn("flex flex-col gap-6 transition-opacity duration-150", carregando && "opacity-60")}
      aria-busy={carregando}
    >
      <section className="painel p-5 sm:p-8" aria-labelledby="titulo-estatisticas">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 id="titulo-estatisticas" className="font-titulo text-3xl font-bold">
              Mapa dos números
            </h2>
            {estatisticas ? (
              <p className="mt-1 text-sm text-muted-foreground">{descreverBase(estatisticas)}</p>
            ) : null}
            {estatisticas && estatisticas.concursos_faltando > 0 ? (
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                <TriangleAlert className="size-4 shrink-0" />
                Histórico incompleto: faltam{" "}
                {estatisticas.concursos_faltando.toLocaleString("pt-BR")} concursos deste intervalo.
              </p>
            ) : null}
          </div>
          <Select value={ultimos?.toString() ?? "todos"} onValueChange={filtrar}>
            <SelectTrigger aria-label="Período" className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todo o histórico salvo</SelectItem>
              <SelectItem value="100">Últimos 100 concursos</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {estatisticas && volante ? (
          <>
            <MapaDeNumeros estatisticas={estatisticas} volante={volante} />
            <p className="mt-6 max-w-[70ch] text-sm text-muted-foreground">
              Cada sorteio é independente: um número que saiu muito, ou que está há tempos sem sair,
              tem a mesma chance dos outros no próximo concurso.
            </p>
          </>
        ) : (
          <p className="py-10 text-center text-muted-foreground">
            Ainda não há concursos suficientes desta loteria importados para mostrar estatísticas.
          </p>
        )}
      </section>

      {estatisticas ? <PremiacoesChart estatisticas={estatisticas} /> : null}
    </div>
  );
}

function descreverBase(estatisticas: Estatisticas): string {
  const { concursos, primeiro_concurso, ultimo_concurso, desde } = estatisticas;
  const inicio = desde ? ` desde ${desde.slice(0, 10).split("-").reverse().join("/")}` : "";
  return `${concursos.toLocaleString("pt-BR")} concursos${inicio} (do ${primeiro_concurso} ao ${ultimo_concurso}). Fonte: Loterias Caixa.`;
}
