import { Card, CardContent } from "@/shared/ui/card";
import { formatarMoedaCompacta } from "@/shared/lib/formatar-moeda";
import type { EstatisticasLoteria, ResultadoLoteria } from "@/entities/loteria/model/types";

export function ResumoLoteria({
  estatisticas,
  resultado,
}: {
  estatisticas: EstatisticasLoteria;
  resultado: ResultadoLoteria | null;
}) {
  const { maior_premio: maiorPremio, percentual_com_ganhador: comGanhador } = estatisticas;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {resultado?.valor_acumulado_proximo ? (
        <Indicador
          titulo={`Prêmio estimado do concurso ${resultado.numero_concurso_proximo ?? "seguinte"}`}
          valor={formatarMoedaCompacta(resultado.valor_acumulado_proximo)}
          detalhe={
            resultado.data_proximo_concurso
              ? `Sorteio em ${new Date(resultado.data_proximo_concurso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}`
              : ""
          }
        />
      ) : null}
      {maiorPremio ? (
        <Indicador
          titulo="Maior prêmio para uma única aposta"
          valor={formatarMoedaCompacta(maiorPremio.premio_por_aposta)}
          detalhe={`Concurso ${maiorPremio.concurso}`}
        />
      ) : null}
      {comGanhador !== null ? (
        <Indicador
          titulo="Concursos com ganhador do prêmio principal"
          valor={`${comGanhador.toLocaleString("pt-BR")}%`}
          detalhe="Nos demais, o prêmio principal acumulou"
        />
      ) : null}
    </div>
  );
}

function Indicador({ titulo, valor, detalhe }: { titulo: string; valor: string; detalhe: string }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1 p-4">
        <span className="text-sm text-muted-foreground">{titulo}</span>
        <span className="text-2xl font-semibold">{valor}</span>
        <span className="text-sm text-muted-foreground">{detalhe}</span>
      </CardContent>
    </Card>
  );
}
