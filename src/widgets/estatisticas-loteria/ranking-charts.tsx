"use client";

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/ui/chart";
import { formatarMoeda, formatarMoedaCompacta } from "@/shared/lib/formatar-moeda";
import type { NumeroEstatistica, PremiacaoConcurso } from "@/entities/loteria/model/types";
import { TabelaDoGrafico } from "./tabela-do-grafico";

const TAMANHO_DO_RANKING = 10;

const configPremiacoes = {
  total_premios: { label: "Total pago", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

const configAtrasados = {
  atraso: { label: "Concursos sem sair", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export function PremiacoesChart({ premiacoes }: { premiacoes: PremiacaoConcurso[] }) {
  const dados = premiacoes.map((item) => ({
    ...item,
    rotulo: `${item.concurso}${item.data ? ` (${item.data.slice(0, 4)})` : ""}`,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Concursos que mais pagaram</CardTitle>
        <CardDescription>
          Soma dos prêmios de todas as faixas, em valores da época, sem corrigir a inflação.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {dados.length === 0 ? (
          <p className="text-sm text-muted-foreground">Sem valores de prêmio neste período.</p>
        ) : (
          <>
            <ChartContainer config={configPremiacoes} className="aspect-auto h-80 w-full">
              <BarChart data={dados} layout="vertical" margin={{ right: 76 }} accessibilityLayer>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="rotulo" tickLine={false} axisLine={false} width={84} interval={0} />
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
                  maxBarSize={20}
                  radius={[0, 4, 4, 0]}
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
      </CardContent>
    </Card>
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

export function AtrasadosChart({ numeros }: { numeros: NumeroEstatistica[] }) {
  const atrasados = [...numeros].sort((a, b) => b.atraso - a.atraso).slice(0, TAMANHO_DO_RANKING);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Números há mais tempo sem sair</CardTitle>
        <CardDescription>
          Quantos concursos seguidos cada número ficou de fora, contando até o último sorteio.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={configAtrasados} className="aspect-auto h-80 w-full">
          <BarChart data={atrasados} layout="vertical" margin={{ right: 40 }} accessibilityLayer>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="numero" tickLine={false} axisLine={false} width={32} interval={0} />
            <ChartTooltip
              content={
                <ChartTooltipContent className="min-w-44" labelFormatter={(_, itens) => `Número ${itens[0]?.payload.numero}`} />
              }
            />
            <Bar
              dataKey="atraso"
              fill="var(--color-atraso)"
              maxBarSize={20}
              radius={[0, 4, 4, 0]}
              isAnimationActive={false}
            >
              <LabelList dataKey="atraso" position="right" className="fill-foreground" />
            </Bar>
          </BarChart>
        </ChartContainer>
        <TabelaDoGrafico
          colunas={["Número", "Concursos sem sair", "Vezes sorteado"]}
          linhas={atrasados.map(({ numero, atraso, vezes }) => [numero, atraso, vezes])}
        />
      </CardContent>
    </Card>
  );
}
