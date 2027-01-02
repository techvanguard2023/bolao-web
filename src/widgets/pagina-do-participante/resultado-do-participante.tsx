"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Trophy } from "lucide-react";
import { ApiError } from "@/shared/api/api-error";
import { clientFetch } from "@/shared/api/client-fetch";
import { getModalidade } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { formatarData } from "@/shared/lib/formatar-data";
import { Bola } from "@/shared/ui/bola";
import { Button } from "@/shared/ui/button";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import { useComemorarPremio } from "@/entities/jogo/model/use-comemorar-premio";
import { aindaNaoChegou, dataDoSorteio } from "@/entities/loteria/model/sorteio";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import type { AcessoParticipante } from "@/entities/acesso/model/types";

export function ResultadoDoParticipante({ token, acesso }: { token: string; acesso: AcessoParticipante }) {
  const { bolao, jogos, ultimo_resultado: ultimoResultado } = acesso;
  const router = useRouter();
  const jaVerificou = useRef(false);
  const [conferindo, setConferindo] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);

  const concurso = bolao.concurso_atual;
  const resultado = bolao.resultado_atual;
  const resumo = resumirConferencia(jogos);
  const semOficial = resultado === null || resultado.manual === true;
  const dataPrevista = dataDoSorteio(concurso, ultimoResultado);
  const antesDoSorteio = dataPrevista !== null && aindaNaoChegou(dataPrevista);
  const podeConferir = concurso !== null && semOficial && !antesDoSorteio;
  const sorteadas = getModalidade(bolao.modalidade)?.sorteadas ?? 0;
  useComemorarPremio(bolao.id, resultado, resumo?.premiados ?? 0);

  async function conferir(avisar: boolean): Promise<void> {
    setConferindo(true);
    setAviso(null);
    try {
      const { sorteado } = await clientFetch<{ sorteado: boolean }>(`/api/acesso/${token}/conferir`, {
        method: "POST",
      });
      if (sorteado) {
        router.refresh();
      } else if (avisar) {
        setAviso("A Caixa ainda não publicou o resultado. Tente de novo mais tarde.");
      }
    } catch (error) {
      if (avisar) {
        setAviso(error instanceof ApiError ? error.message : "Não foi possível conferir. Tente de novo.");
      }
    } finally {
      setConferindo(false);
    }
  }

  useEffect(() => {
    if (jaVerificou.current) return;
    jaVerificou.current = true;
    if (podeConferir) void conferir(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="font-titulo text-xl font-bold">
          {concurso === null ? "Concurso não definido" : `Concurso ${concurso}`}
        </h2>
        <span className="text-sm font-medium">
          {resultado?.manual
            ? "Resultado informado pelo organizador, ainda sem o oficial da Caixa"
            : resultado
              ? resultado.data_apuracao
                ? `Sorteado em ${formatarData(resultado.data_apuracao)}`
                : "Sorteado"
              : dataPrevista
                ? `Sorteio em ${formatarData(dataPrevista)}`
                : "Aguardando sorteio"}
        </span>
      </div>

      {resultado ? (
        <DezenasSorteadas resultado={resultado} size="lg" />
      ) : (
        <div className="flex flex-wrap gap-2" aria-hidden>
          {Array.from({ length: sorteadas }, (_, indice) => (
            <Bola key={indice} variant="vazia" size={sorteadas > 8 ? "md" : "lg"} />
          ))}
        </div>
      )}

      {resultado && resumo ? (
        <p className="mt-5 font-medium" role="status">
          {resumo.premiados > 0 ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-sol px-4 py-1.5 font-bold text-foreground">
              <Trophy className="size-5" />
              {resumo.texto}
            </span>
          ) : (
            resumo.texto
          )}
        </p>
      ) : null}

      {podeConferir ? (
        <Button
          variant="tinta"
          className="mt-5"
          onClick={() => void conferir(true)}
          disabled={conferindo}
        >
          <RefreshCw className={cn(conferindo && "animate-spin")} />
          {conferindo ? "Conferindo..." : "Conferir resultado"}
        </Button>
      ) : null}
      {aviso ? (
        <p className="mt-4 font-medium" role="status">
          {aviso}
        </p>
      ) : null}
    </div>
  );
}
