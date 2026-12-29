"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { cn } from "@/shared/lib/cn";
import { MODALIDADES_COM_ESTATISTICAS, labelModalidade } from "@/shared/config/modalidades";
import type { EstatisticasLoteria as Estatisticas, ResultadoLoteria } from "@/entities/loteria/model/types";
import { FrequenciaChart } from "./frequencia-chart";
import { AtrasadosChart, PremiacoesChart } from "./ranking-charts";
import { ResumoLoteria } from "./resumo-loteria";

/** Com menos concursos que isto, contagem e média não dizem nada. */
const MINIMO_DE_CONCURSOS = 30;

type EstatisticasLoteriaProps = {
  modalidade: string;
  ultimos: number | null;
  estatisticas: Estatisticas | null;
  resultado: ResultadoLoteria | null;
};

export function EstatisticasLoteria({
  modalidade,
  ultimos,
  estatisticas: recebidas,
  resultado,
}: EstatisticasLoteriaProps) {
  const estatisticas =
    recebidas && recebidas.concursos >= MINIMO_DE_CONCURSOS ? recebidas : null;
  const router = useRouter();
  const [carregando, startTransition] = useTransition();

  function filtrar(novaModalidade: string, novoPeriodo: string): void {
    const filtros = new URLSearchParams({ modalidade: novaModalidade });
    if (novoPeriodo !== "todos") filtros.set("ultimos", novoPeriodo);
    startTransition(() => router.replace(`/dashboard?${filtros}`, { scroll: false }));
  }

  const periodo = ultimos?.toString() ?? "todos";

  return (
    <section className="flex flex-col gap-4" aria-labelledby="titulo-estatisticas">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="titulo-estatisticas" className="text-xl font-bold">
            Estatísticas da {labelModalidade(modalidade)}
          </h2>
          {estatisticas ? (
            <p className="text-sm text-muted-foreground">{descreverBase(estatisticas)}</p>
          ) : null}
          {estatisticas && estatisticas.concursos_faltando > 0 ? (
            <p className="flex items-center gap-1.5 text-sm font-medium">
              <TriangleAlert className="h-4 w-4" />
              Histórico incompleto: faltam{" "}
              {estatisticas.concursos_faltando.toLocaleString("pt-BR")} concursos deste intervalo.
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor="estatisticas_modalidade">Loteria</Label>
            <Select value={modalidade} onValueChange={(valor) => filtrar(valor, periodo)}>
              <SelectTrigger id="estatisticas_modalidade" className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MODALIDADES_COM_ESTATISTICAS.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="estatisticas_periodo">Período</Label>
            <Select value={periodo} onValueChange={(valor) => filtrar(modalidade, valor)}>
              <SelectTrigger id="estatisticas_periodo" className="w-52">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todo o histórico salvo</SelectItem>
                <SelectItem value="100">Últimos 100 concursos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {estatisticas ? (
        <div
          className={cn("flex flex-col gap-4 transition-opacity", carregando && "opacity-50")}
          aria-busy={carregando}
        >
          <ResumoLoteria estatisticas={estatisticas} resultado={resultado} />
          <FrequenciaChart estatisticas={estatisticas} />
          <div className="grid gap-4 lg:grid-cols-2">
            <PremiacoesChart premiacoes={estatisticas.maiores_premiacoes} />
            <AtrasadosChart numeros={estatisticas.numeros} />
          </div>
          <p className="text-sm text-muted-foreground">
            Cada sorteio é independente: um número que saiu muito, ou que está há tempos sem sair,
            tem a mesma chance dos outros no próximo concurso.
          </p>
        </div>
      ) : (
        <p className="rounded-lg border p-6 text-center text-sm text-muted-foreground">
          Ainda não há concursos suficientes desta loteria importados para mostrar estatísticas.
        </p>
      )}
    </section>
  );
}

function descreverBase(estatisticas: Estatisticas): string {
  const { concursos, primeiro_concurso, ultimo_concurso, desde } = estatisticas;
  const inicio = desde ? ` desde ${desde.slice(0, 10).split("-").reverse().join("/")}` : "";
  return `${concursos.toLocaleString("pt-BR")} concursos${inicio} (do ${primeiro_concurso} ao ${ultimo_concurso}). Fonte: Loterias Caixa.`;
}
