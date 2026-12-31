"use client";

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/ui/chart";
import { formatarMoeda, formatarMoedaCompacta, formatarMoedaPorExtenso } from "@/shared/lib/formatar-moeda";
import type { EstatisticasLoteria, PremiacaoConcurso } from "@/entities/loteria/model/types";
import { TabelaDoGrafico } from "./tabela-do-grafico";

const configPremiacoes = {
  total_premios: { label: "Total pago", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export function PremiacoesChart({ estatisticas }: { estatisticas: EstatisticasLoteria }) {
  const {
    maiores_premiacoes: premiacoes,
    maior_premio: maiorPremio,
    percentual_com_ganhador: comGanhador,
  } = estatisticas;
  const dados = premiacoes.map((item) => ({
    ...item,
    rotulo: `${item.concurso}${item.data ? ` (${item.data.slice(0, 4)})` : ""}`,
  }));

  return (
    <section
      className="painel grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
      aria-labelledby="titulo-premiacoes"
    >
      <div>
        <h2 id="titulo-premiacoes" className="font-titulo text-3xl font-bold">
          Concursos que mais pagaram
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Soma dos prêmios de todas as faixas, em valores da época, sem corrigir a inflação.
        </p>
        {maiorPremio ? (
          <p className="mt-6">
            O maior prêmio para uma única aposta foi de{" "}
            <strong className="font-titulo text-lg font-bold">
              {formatarMoedaPorExtenso(maiorPremio.premio_por_aposta)}
            </strong>
            , no concurso {maiorPremio.concurso}.
          </p>
        ) : null}
        {comGanhador !== null ? (
          <p className="mt-3">
            <strong className="font-titulo text-lg font-bold">
              {comGanhador.toLocaleString("pt-BR")}%
            </strong>{" "}
            dos concursos tiveram ganhador do prêmio principal. Nos demais, ele acumulou.
          </p>
        ) : null}
      </div>
      <div className="min-w-0">
        {dados.length === 0 ? (
          <p className="text-sm text-muted-foreground">Sem valores de prêmio neste período.</p>
        ) : (
          <>
            <ChartContainer config={configPremiacoes} className="aspect-auto h-80 w-full">
              <BarChart data={dados} layout="vertical" margin={{ right: 76 }} accessibilityLayer>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="rotulo" tickLine={false} axisLine={false} width={96} interval={0} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      labelFormatter={(_, itens) => `Concurso ${itens[0]?.payload.concurso}`}
                      formatter={(_valor, _nome, item) => (
                        <DetalhePremiacao premiacao={item.payload as PremiacaoConcurso} />
                      )}
                    />
                  }
                />
                <Bar
                  dataKey="total_premios"
                  fill="var(--color-total_premios)"
                  maxBarSize={18}
                  radius={[0, 6, 6, 0]}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="total_premios"
                    position="right"
                    className="fill-foreground"
                    formatter={formatarMoedaCompacta}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
            <TabelaDoGrafico
              colunas={["Concurso", "Data", "Total pago", "Ganhadores", "Prêmio principal por aposta"]}
              linhas={premiacoes.map((item) => [
                item.concurso,
                item.data?.split("-").reverse().join("/") ?? "—",
                formatarMoeda(item.total_premios),
                item.ganhadores,
                item.ganhadores > 0 ? formatarMoeda(item.premio_por_aposta) : "Acumulou",
              ])}
            />
          </>
        )}
      </div>
    </section>
  );
}

function DetalhePremiacao({ premiacao }: { premiacao: PremiacaoConcurso }) {
  const { total_premios, ganhadores, premio_por_aposta } = premiacao;
  return (
    <div className="grid gap-1">
      <span className="font-medium">{formatarMoeda(total_premios)} no total</span>
      <span className="text-muted-foreground">
        {ganhadores > 0
          ? `${ganhadores.toLocaleString("pt-BR")} ${ganhadores === 1 ? "ganhador" : "ganhadores"} do principal, ${formatarMoeda(premio_por_aposta)} por aposta`
          : "Prêmio principal acumulou"}
      </span>
    </div>
  );
}
