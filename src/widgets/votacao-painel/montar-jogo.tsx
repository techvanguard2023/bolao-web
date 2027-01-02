"use client";

import { useState } from "react";
import { Check, Dices, Wand2 } from "lucide-react";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { Bola } from "@/shared/ui/bola";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { useManageJogo } from "@/features/manage-jogo/model/use-manage-jogo";
import { useManageVotacao } from "@/features/manage-votacao/model/use-manage-votacao";
import type { RegraDaCota } from "@/entities/bolao/model/types";
import type { Aposta } from "@/entities/loteria/model/types";
import type { SugestaoDeJogo } from "@/entities/votacao/model/types";

type MontarJogoProps = {
  bolaoId: number;
  apostas: Aposta[];
  regra: RegraDaCota | null;
};

/** Propõe um jogo com os mais votados; nada é salvo até o organizador confirmar. */
export function MontarJogo({ bolaoId, apostas, regra }: MontarJogoProps) {
  const { enviando, erro, sugerir } = useManageVotacao(bolaoId);
  const { state, createJogo } = useManageJogo(bolaoId);
  const [escolhida, setEscolhida] = useState("");
  const [sugestao, setSugestao] = useState<SugestaoDeJogo | null>(null);
  const [salvo, setSalvo] = useState(false);

  const permitidas = regra ? apostas.filter(({ valor }) => valor >= regra.valor_minimo_jogo) : apostas;
  const aposta =
    permitidas.find((item) => item.quantidade_numeros === Number(escolhida)) ??
    regra?.sugestao ??
    permitidas[0];

  if (!aposta) {
    return (
      <p className="text-sm text-muted-foreground">
        Há cotas demais para dividir um jogo desta loteria. Diminua as cotas para montar o jogo.
      </p>
    );
  }

  const ocupado = enviando || state.status === "loading";
  const mensagemDeErro = erro ?? (state.status === "error" ? state.error : null);

  async function handleMontar(): Promise<void> {
    setSalvo(false);
    setSugestao(await sugerir(aposta!.quantidade_numeros));
  }

  async function handleSalvar(): Promise<void> {
    if (!sugestao) return;
    if (await createJogo({ numeros: sugestao.numeros })) setSalvo(true);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex min-w-60 flex-1 flex-col gap-2 sm:max-w-xs">
          <Label htmlFor="montar-quantidade">Tamanho do jogo</Label>
          <Select
            value={aposta.quantidade_numeros.toString()}
            onValueChange={(valor) => {
              setEscolhida(valor);
              setSugestao(null);
            }}
            disabled={ocupado}
          >
            <SelectTrigger id="montar-quantidade">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {permitidas.map((item) => (
                <SelectItem key={item.quantidade_numeros} value={item.quantidade_numeros.toString()}>
                  {item.quantidade_numeros} números, {formatarMoeda(item.valor)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          variant={sugestao ? "outline" : "default"}
          onClick={() => void handleMontar()}
          disabled={ocupado}
        >
          {sugestao?.sorteados.length ? <Dices /> : <Wand2 />}
          {enviando ? "Montando..." : sugestao?.sorteados.length ? "Sortear de novo" : "Montar jogo"}
        </Button>
      </div>

      {sugestao ? (
        <div className="rounded-2xl bg-secondary p-5" aria-live="polite">
          <div className="flex flex-wrap gap-2">
            {sugestao.numeros.split(", ").map((numero) => (
              <Bola
                key={numero}
                numero={numero}
                variant={sugestao.sorteados.includes(numero) ? "acerto" : "papel"}
              />
            ))}
          </div>
          <p className="mt-4 text-sm">
            {sugestao.sorteados.length > 0
              ? `Em amarelo, o que entrou por sorteio: ${sugestao.sorteados.join(", ")}. Os outros são os mais votados.`
              : "Todos são os mais votados, sem precisar de sorteio."}
          </p>
          {salvo ? (
            <p className="mt-4 flex items-center gap-2 font-semibold text-primary" role="status">
              <Check className="size-5" />
              Jogo salvo. Ele está na aba Jogos.
            </p>
          ) : (
            <Button className="mt-4" onClick={() => void handleSalvar()} disabled={ocupado}>
              {state.status === "loading" ? "Salvando..." : `Salvar jogo de ${formatarMoeda(aposta.valor)}`}
            </Button>
          )}
        </div>
      ) : null}

      {mensagemDeErro ? (
        <p className="text-sm font-medium text-destructive" role="alert">
          {mensagemDeErro}
        </p>
      ) : null}
    </div>
  );
}
