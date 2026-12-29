import { listBoloes } from "@/entities/bolao/api/bolao-api";
import { getEstatisticasLoteria, getResultadoLoteria } from "@/entities/loteria/api/loteria-api";
import { MODALIDADES_COM_ESTATISTICAS } from "@/shared/config/modalidades";
import { EstatisticasLoteria } from "@/widgets/estatisticas-loteria/estatisticas-loteria";

type DashboardPageProps = {
  searchParams: Promise<{ modalidade?: string; ultimos?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const [filtros, { data: boloes }] = await Promise.all([searchParams, listBoloes()]);

  const temEstatisticas = (valor?: string): valor is string =>
    MODALIDADES_COM_ESTATISTICAS.some(({ value }) => value === valor);
  const modalidade =
    [filtros.modalidade, ...boloes.map((bolao) => bolao.modalidade)].find(temEstatisticas) ??
    "megasena";
  const ultimos = filtros.ultimos === "100" ? 100 : null;

  const [estatisticas, resultado] = await Promise.all([
    getEstatisticasLoteria(modalidade, ultimos),
    getResultadoLoteria(modalidade),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <EstatisticasLoteria
        modalidade={modalidade}
        ultimos={ultimos}
        estatisticas={estatisticas}
        resultado={resultado}
      />
    </div>
  );
}
