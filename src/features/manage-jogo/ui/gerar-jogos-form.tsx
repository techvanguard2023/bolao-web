"use client";

import { useState, type FormEvent } from "react";
import { Dices } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { RegraDaCota } from "@/entities/bolao/model/types";
import type { Jogo } from "@/entities/jogo/model/types";
import type { Aposta } from "@/entities/loteria/model/types";
import { useManageJogo } from "../model/use-manage-jogo";

const MAXIMO_DE_JOGOS = 50;

type GerarJogosFormProps = {
  bolaoId: number;
  apostas: Aposta[];
  regra: RegraDaCota | null;
  onCreated: (jogos: Jogo[]) => void;
};

export function GerarJogosForm({ bolaoId, apostas, regra, onCreated }: GerarJogosFormProps) {
  const { state, gerarJogos } = useManageJogo(bolaoId);
  const [escolhida, setEscolhida] = useState("");
  const [quantidadeJogos, setQuantidadeJogos] = useState("1");

  const permitidas = regra ? apostas.filter(({ valor }) => valor >= regra.valor_minimo_jogo) : apostas;
  // Sem escolha, ou se as cotas mudaram e a escolha deixou de valer, usa o maior jogo que o dinheiro paga.
  const aposta =
    permitidas.find((item) => item.quantidade_numeros === Number(escolhida)) ??
    regra?.sugestao ??
    permitidas[0];
  const total = aposta ? aposta.valor * Number(quantidadeJogos) : 0;
  const passaDoDinheiro = regra !== null && total > regra.dinheiro_livre;

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!aposta) return;
    const jogos = await gerarJogos({
      quantidade_numeros: aposta.quantidade_numeros,
      quantidade_jogos: Number(quantidadeJogos),
    });
    if (jogos) {
      onCreated(jogos);
    }
  }

  if (apostas.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        A geração automática e o valor da aposta ainda não estão disponíveis para esta modalidade.
      </p>
    );
  }

  if (!aposta) {
    return (
      <p className="text-sm text-muted-foreground">
        Há cotas demais para dividir um jogo desta loteria. Diminua as cotas para gerar jogos.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-[1fr_6.5rem] gap-3">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="quantidade_numeros">Números por jogo</Label>
          <Select value={aposta.quantidade_numeros.toString()} onValueChange={setEscolhida}>
            <SelectTrigger id="quantidade_numeros">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {permitidas.map((item) => (
                <SelectItem key={item.quantidade_numeros} value={item.quantidade_numeros.toString()}>
                  {item.quantidade_numeros} números — {formatarMoeda(item.valor)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="quantidade_jogos">Quantos jogos</Label>
          <Input
            id="quantidade_jogos"
            type="number"
            min={1}
            max={MAXIMO_DE_JOGOS}
            value={quantidadeJogos}
            onChange={(event) => setQuantidadeJogos(event.target.value)}
            required
          />
        </div>
      </div>

      <Button type="submit" size="lg" variant="outline" disabled={state.status === "loading"}>
        <Dices />
        {state.status === "loading" ? "Gerando..." : `Gerar jogos por ${formatarMoeda(total)}`}
      </Button>

      {regra ? (
        <p className="-mt-1 text-center text-sm text-muted-foreground" aria-live="polite">
          {passaDoDinheiro
            ? `Passa dos ${formatarMoeda(regra.dinheiro_livre)} livres no bolão`
            : `Cabe nos ${formatarMoeda(regra.dinheiro_livre)} livres no bolão`}
        </p>
      ) : null}

      {state.status === "error" ? (
        <p className="w-full text-sm text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}
