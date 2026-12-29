"use client";

import { useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { RefreshResultadoButton } from "@/features/refresh-resultado/ui/refresh-resultado-button";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { labelModalidade } from "@/shared/config/modalidades";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";

export function ResultadoCard({
  modalidade,
  resultado: resultadoInicial,
}: {
  modalidade: string;
  resultado: ResultadoLoteria | null;
}) {
  const [resultado, setResultado] = useState<ResultadoLoteria | null>(resultadoInicial);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resultado — {labelModalidade(modalidade)}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {resultado ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Concurso {resultado.concurso}
                {resultado.data_apuracao
                  ? ` · ${new Date(resultado.data_apuracao).toLocaleDateString("pt-BR")}`
                  : ""}
              </span>
              <Badge variant={resultado.acumulado ? "secondary" : "default"}>
                {resultado.acumulado ? "Acumulou" : "Teve ganhador"}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              {resultado.dezenas.map((dezena, index) => (
                <span
                  key={`${dezena}-${index}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {dezena}
                </span>
              ))}
            </div>

            {resultado.acumulado && resultado.valor_acumulado_proximo ? (
              <p className="text-sm text-muted-foreground">
                Valor estimado para o próximo concurso:{" "}
                <span className="font-medium text-foreground">
                  {formatarMoeda(resultado.valor_acumulado_proximo)}
                </span>
                {resultado.numero_concurso_proximo ? ` (concurso ${resultado.numero_concurso_proximo})` : ""}
                {resultado.data_proximo_concurso
                  ? ` em ${new Date(resultado.data_proximo_concurso).toLocaleDateString("pt-BR")}`
                  : ""}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Nenhum resultado disponível ainda para esta modalidade.
          </p>
        )}

        <RefreshResultadoButton modalidade={modalidade} onUpdated={setResultado} />
      </CardContent>
    </Card>
  );
}
