"use client";

import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/ui/chart";
import type { EstatisticasLoteria } from "@/entities/loteria/model/types";
import { TabelaDoGrafico } from "./tabela-do-grafico";

const DESTAQUES = 6;

const config = {
  vezes: { label: "Vezes sorteado", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export function FrequenciaChart({ estatisticas }: { estatisticas: EstatisticasLoteria }) {
  const { numeros, media } = estatisticas;
  const ranking = [...numeros].sort((a, b) => b.vezes - a.vezes);
  const destaques = ranking.slice(0, DESTAQUES);
  const destacados = new Set(destaques.map(({ numero }) => numero));
  const mediaFormatada = media.toLocaleString("pt-BR");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Números mais sorteados</CardTitle>
        <CardDescription>
          Os {DESTAQUES} que mais saíram, em azul:{" "}
          <span className="text-foreground">
            {destaques.map(({ numero, vezes }) => `${numero} (${vezes}x)`).join(", ")}
          </span>
          . A linha tracejada é a média, {mediaFormatada} vezes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-64 w-full">
          <BarChart data={numeros} margin={{ top: 8, right: 8, left: 0 }} barCategoryGap={2} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="numero" tickLine={false} axisLine={false} minTickGap={6} />
            <YAxis tickLine={false} axisLine={false} width={40} allowDecimals={false} />
            <ChartTooltip
              content={
                <ChartTooltipContent className="min-w-44" labelFormatter={(_, itens) => `Número ${itens[0]?.payload.numero}`} />
              }
            />
            <Bar dataKey="vezes" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false}>
              {numeros.map(({ numero }) => (
                <Cell
                  key={numero}
                  fill={
                    destacados.has(numero) ? "var(--color-vezes)" : "hsl(var(--muted-foreground) / 0.45)"
                  }
                />
              ))}
            </Bar>
            <ReferenceLine
              y={media}
              stroke="hsl(var(--foreground))"
              strokeWidth={1.5}
              strokeDasharray="6 4"
            />
          </BarChart>
        </ChartContainer>
        <TabelaDoGrafico
          colunas={["Número", "Vezes sorteado", "Concursos sem sair"]}
          linhas={ranking.map(({ numero, vezes, atraso }) => [numero, vezes, atraso])}
        />
      </CardContent>
    </Card>
  );
}
