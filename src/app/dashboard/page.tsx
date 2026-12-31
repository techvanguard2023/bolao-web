import Link from "next/link";
import { listBoloes } from "@/entities/bolao/api/bolao-api";
import { BilheteBolao } from "@/entities/bolao/ui/bilhete-bolao";
import { getEstatisticasLoteria, getResultadoLoteria } from "@/entities/loteria/api/loteria-api";
import { MODALIDADES_COM_ESTATISTICAS } from "@/shared/config/modalidades";
import { ProximoSorteio } from "@/widgets/estatisticas-loteria/proximo-sorteio";
import { EstatisticasLoteria } from "@/widgets/estatisticas-loteria/estatisticas-loteria";

const BOLOES_EM_DESTAQUE = 3;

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

  const destaques = boloes.filter((bolao) => bolao.ativo).slice(0, BOLOES_EM_DESTAQUE);

  return (
    <div data-tema={modalidade}>
      <ProximoSorteio modalidade={modalidade} ultimos={ultimos} resultado={resultado} />

      <div className="conteudo relative -mt-16 flex flex-col gap-14">
        <EstatisticasLoteria
          key={modalidade}
          modalidade={modalidade}
          ultimos={ultimos}
          estatisticas={estatisticas}
        />

        {destaques.length > 0 ? (
          <section aria-labelledby="titulo-boloes">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2 id="titulo-boloes" className="font-titulo text-3xl font-bold">
                Seus bolões
              </h2>
              <Link
                href="/dashboard/boloes"
                className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Ver todos
              </Link>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destaques.map((bolao) => (
                <li key={bolao.id}>
                  <BilheteBolao bolao={bolao} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
