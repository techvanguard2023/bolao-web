"use client";

import { useRef, useState } from "react";
import { CheckCheck, Trash2, Undo2 } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import { getModalidade } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { BaixarPdfButton } from "@/features/baixar-pdf/ui/baixar-pdf-button";
import { AddJogoForm } from "@/features/manage-jogo/ui/add-jogo-form";
import { GerarJogosForm } from "@/features/manage-jogo/ui/gerar-jogos-form";
import { MarcarFeitoDialog } from "@/features/manage-jogo/ui/marcar-feito-dialog";
import { useManageJogo } from "@/features/manage-jogo/model/use-manage-jogo";
import {
  CarimboFeito,
  NumerosDoJogo,
  PontosDoJogo,
  ValorDoJogo,
} from "@/entities/jogo/ui/jogo-conferido";
import type { RegraDaCota } from "@/entities/bolao/model/types";
import type { AtualizarJogoInput, Jogo } from "@/entities/jogo/model/types";
import type { Aposta } from "@/entities/loteria/model/types";

export function JogoTable({
  bolaoId,
  modalidade,
  jogos: initialJogos,
  apostas,
  regra,
}: {
  bolaoId: number;
  modalidade: string;
  jogos: Jogo[];
  apostas: Aposta[];
  /** Null quando não há mínimo por cota a respeitar. */
  regra: RegraDaCota | null;
}) {
  const [jogos, setJogos] = useState<Jogo[]>(initialJogos);
  // O que já estava na tela ao abrir não se mexe: só o que muda aqui dentro ganha movimento.
  const jaEstavam = useRef(new Set(initialJogos.map((jogo) => jogo.id)));
  const jaFeitos = useRef(
    new Set(initialJogos.filter((jogo) => jogo.valor_pago !== null).map((jogo) => jogo.id)),
  );
  const { state, updateJogo, marcarTodosFeitos, deleteJogo } = useManageJogo(bolaoId);

  const jogosPorFazer = jogos.filter(
    (jogo) =>
      jogo.ativo && jogo.valor_pago === null && jogo.valor !== null && !abaixoDoMinimo(jogo, regra),
  );
  const valorPorFazer = jogosPorFazer.reduce((soma, jogo) => soma + (jogo.valor ?? 0), 0);

  function handleCreated(novos: Jogo[]): void {
    setJogos((current) => [...current, ...novos]);
  }

  function handleUpdated(atualizado: Jogo): void {
    setJogos((current) => current.map((item) => (item.id === atualizado.id ? atualizado : item)));
  }

  async function handleUpdate(id: number, input: AtualizarJogoInput): Promise<void> {
    const atualizado = await updateJogo(id, input);
    if (atualizado) {
      handleUpdated(atualizado);
    }
  }

  async function handleMarcarTodos(): Promise<void> {
    const atualizados = await marcarTodosFeitos();
    if (atualizados) {
      setJogos(atualizados);
    }
  }

  async function handleDelete(id: number): Promise<boolean> {
    const ok = await deleteJogo(id);
    if (ok) {
      setJogos((current) => current.filter((item) => item.id !== id));
    }
    return ok;
  }

  const carregando = state.status === "loading";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
      <section className="painel p-5 sm:p-6" aria-labelledby="titulo-novo-jogo">
        <h2 id="titulo-novo-jogo" className="mb-4 font-titulo text-2xl font-bold">
          Novo jogo
        </h2>
        <AddJogoForm
          bolaoId={bolaoId}
          volante={getModalidade(modalidade)?.volante ?? null}
          apostas={apostas}
          regra={regra}
          onCreated={(jogo) => handleCreated([jogo])}
        />
        <h3 className="mb-3 mt-8 border-t pt-6 font-titulo text-lg font-bold">Gerar automaticamente</h3>
        <GerarJogosForm
          bolaoId={bolaoId}
          apostas={apostas}
          regra={regra}
          onCreated={handleCreated}
        />
      </section>

      <section className="painel p-5 sm:p-6" aria-labelledby="titulo-jogos">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="titulo-jogos" className="font-titulo text-2xl font-bold">
              Jogos do bolão
            </h2>
            {jogos.length > 0 ? (
              <p className="text-sm text-muted-foreground">
                {jogosPorFazer.length > 0
                  ? `Falta apostar ${jogosPorFazer.length}, no total de ${formatarMoeda(valorPorFazer)}`
                  : "Nada por apostar"}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-start gap-2">
            {jogos.some((jogo) => jogo.valor_pago !== null) ? (
              <BaixarPdfButton bolaoId={bolaoId} relatorio="jogos" descricao="dos jogos feitos" />
            ) : null}
            {jogosPorFazer.length > 1 ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => void handleMarcarTodos()}
                disabled={carregando}
              >
                <CheckCheck />
                Marcar os {jogosPorFazer.length} como feitos
              </Button>
            ) : null}
          </div>
        </div>

        {state.status === "error" ? (
          <p className="py-2 text-sm font-medium text-destructive">{state.error}</p>
        ) : null}

        {jogos.length === 0 ? (
          <p className="py-14 text-center text-muted-foreground">
            Marque os números no volante ou gere jogos prontos. Eles aparecem aqui.
          </p>
        ) : (
          <ul className="divide-y">
            {jogos.map((jogo) => {
              const novo = !jaEstavam.current.has(jogo.id);
              const proibido = abaixoDoMinimo(jogo, regra);
              return (
                <li key={jogo.id} className={cn("py-4", novo && "linha-nova")}>
                  <div className={cn("flex items-start gap-4", !jogo.ativo && "opacity-60")}>
                    <div className="min-w-0 flex-1">
                      <NumerosDoJogo jogo={jogo} chegando={novo} />
                    </div>
                    <span className="whitespace-nowrap text-right">
                      <span className="font-titulo text-lg font-bold">
                        <ValorDoJogo jogo={jogo} />
                      </span>
                      {regra && jogo.valor !== null ? (
                        <span
                          className={cn(
                            "block text-sm",
                            proibido ? "font-medium text-destructive" : "text-muted-foreground",
                          )}
                        >
                          {formatarMoeda(jogo.valor / regra.cotas)} por cota
                        </span>
                      ) : null}
                    </span>
                  </div>
                  <div className="mt-2.5 flex min-h-9 flex-wrap items-center justify-between gap-2">
                    <span className="flex flex-wrap items-center gap-2">
                      {jogo.valor_pago !== null ? (
                        <CarimboFeito batendo={!jaFeitos.current.has(jogo.id)} />
                      ) : null}
                      {jogo.ativo ? null : <Badge variant="secondary">Inativo</Badge>}
                      {proibido ? (
                        <Badge variant="outline" className="border-destructive/40 text-destructive">
                          Abaixo do mínimo por cota
                        </Badge>
                      ) : null}
                      <PontosDoJogo jogo={jogo} />
                    </span>
                    <span className="flex flex-wrap items-center gap-1">
                      {jogo.valor_pago !== null ? (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            jaFeitos.current.delete(jogo.id);
                            void handleUpdate(jogo.id, { valor_pago: null });
                          }}
                          disabled={carregando}
                        >
                          <Undo2 />
                          Desfazer
                        </Button>
                      ) : (
                        <>
                          <ConfirmarExclusaoDialog
                            titulo="Remover este jogo?"
                            descricao={`Números: ${jogo.numeros}. O jogo sai do bolão. Não dá para desfazer.`}
                            acao="Remover jogo"
                            erro={state.status === "error" ? state.error : null}
                            onConfirmar={() => handleDelete(jogo.id)}
                          >
                            <Button
                              size="sm"
                              variant="perigo"
                              disabled={carregando}
                              aria-label={`Remover o jogo ${jogo.numeros}`}
                            >
                              <Trash2 />
                              Remover
                            </Button>
                          </ConfirmarExclusaoDialog>
                          {jogo.ativo || !proibido ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => void handleUpdate(jogo.id, { ativo: !jogo.ativo })}
                              disabled={carregando}
                            >
                              {jogo.ativo ? "Desativar" : "Ativar"}
                            </Button>
                          ) : null}
                          {jogo.ativo && !proibido ? (
                            <MarcarFeitoDialog jogo={jogo} onUpdated={handleUpdated} />
                          ) : null}
                        </>
                      )}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function abaixoDoMinimo(jogo: Jogo, regra: RegraDaCota | null): boolean {
  return regra !== null && jogo.valor !== null && jogo.valor < regra.valor_minimo_jogo;
}
