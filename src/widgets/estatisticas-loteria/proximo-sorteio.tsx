import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";
import { labelModalidade } from "@/shared/config/modalidades";
import { formatarData, formatarDataLonga } from "@/shared/lib/formatar-data";
import { formatarMoedaPorExtenso } from "@/shared/lib/formatar-moeda";
import { Faixa } from "@/shared/ui/faixa";
import { SeletorLoteria } from "./seletor-loteria";

export function ProximoSorteio({
  modalidade,
  ultimos,
  resultado,
}: {
  modalidade: string;
  ultimos: number | null;
  resultado: ResultadoLoteria | null;
}) {
  const premio = resultado?.valor_acumulado_proximo ?? null;

  return (
    <Faixa>
      <SeletorLoteria modalidade={modalidade} ultimos={ultimos} />

      <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="font-titulo text-xl font-semibold sm:text-2xl">
            {premio
              ? `O próximo sorteio da ${labelModalidade(modalidade)} pode pagar`
              : labelModalidade(modalidade)}
          </h1>
          {premio ? (
            <p className="mt-1 font-titulo text-[2.75rem] font-extrabold leading-none tracking-tight sm:text-7xl">
              {formatarMoedaPorExtenso(premio)}
            </p>
          ) : null}
          {resultado?.numero_concurso_proximo ? (
            <p className="mt-4 font-medium">
              Concurso {resultado.numero_concurso_proximo}
              {resultado.data_proximo_concurso
                ? `, ${formatarDataLonga(resultado.data_proximo_concurso)}`
                : ""}
            </p>
          ) : null}
        </div>

        {resultado ? (
          <div className="pb-2">
            <p className="mb-3 text-sm font-medium">
              Último resultado: concurso {resultado.concurso}
              {resultado.data_apuracao ? `, ${formatarData(resultado.data_apuracao)}` : ""}
              {resultado.acumulado ? ". Acumulou." : "."}
            </p>
            <DezenasSorteadas resultado={resultado} />
          </div>
        ) : (
          <p className="pb-2">Nenhum resultado disponível ainda para esta loteria.</p>
        )}
      </div>
    </Faixa>
  );
}
