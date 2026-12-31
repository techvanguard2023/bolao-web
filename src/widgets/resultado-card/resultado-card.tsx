"use client";

import { useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import { RefreshResultadoButton } from "@/features/refresh-resultado/ui/refresh-resultado-button";
import { formatarData } from "@/shared/lib/formatar-data";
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
    <section className="painel p-5 sm:p-8" aria-labelledby="titulo-resultado">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="titulo-resultado" className="font-titulo text-2xl font-bold">
            Último sorteio da {labelModalidade(modalidade)}
          </h2>
          {resultado ? (
            <p className="mt-1 flex flex-wrap items-center gap-2 text-muted-foreground">
              Concurso {resultado.concurso}
              {resultado.data_apuracao ? `, ${formatarData(resultado.data_apuracao)}` : ""}
              <Badge variant={resultado.acumulado ? "secondary" : "default"}>
                {resultado.acumulado ? "Acumulou" : "Teve ganhador"}
              </Badge>
            </p>
          ) : null}
        </div>
        <RefreshResultadoButton modalidade={modalidade} onUpdated={setResultado} />
      </div>

      {resultado ? (
        <>
          <DezenasSorteadas resultado={resultado} size="lg" />
          {resultado.acumulado && resultado.valor_acumulado_proximo ? (
            <p className="mt-7 max-w-[60ch]">
              O próximo concurso
              {resultado.numero_concurso_proximo ? `, o ${resultado.numero_concurso_proximo},` : ""}{" "}
              pode pagar{" "}
              <strong className="font-titulo text-lg font-bold">
                {formatarMoeda(resultado.valor_acumulado_proximo)}
              </strong>
              {resultado.data_proximo_concurso
                ? ` em ${formatarData(resultado.data_proximo_concurso)}`
                : ""}
              .
            </p>
          ) : null}
        </>
      ) : (
        <p className="py-8 text-center text-muted-foreground">
          Nenhum resultado disponível ainda para esta modalidade.
        </p>
      )}
    </section>
  );
}
