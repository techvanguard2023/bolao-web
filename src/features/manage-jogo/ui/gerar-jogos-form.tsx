"use client";

import { useState, type FormEvent } from "react";
import { Dices } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { Jogo } from "@/entities/jogo/model/types";
import type { Aposta } from "@/entities/loteria/model/types";
import { useManageJogo } from "../model/use-manage-jogo";

const MAXIMO_DE_JOGOS = 50;

type GerarJogosFormProps = {
  bolaoId: number;
  apostas: Aposta[];
  onCreated: (jogos: Jogo[]) => void;
};

export function GerarJogosForm({ bolaoId, apostas, onCreated }: GerarJogosFormProps) {
  const { state, gerarJogos } = useManageJogo(bolaoId);
  const [quantidadeNumeros, setQuantidadeNumeros] = useState(
    apostas[0]?.quantidade_numeros.toString() ?? "",
  );
  const [quantidadeJogos, setQuantidadeJogos] = useState("1");

  const aposta = apostas.find((item) => item.quantidade_numeros === Number(quantidadeNumeros));
  const total = aposta ? aposta.valor * Number(quantidadeJogos) : 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const jogos = await gerarJogos({
      quantidade_numeros: Number(quantidadeNumeros),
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

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="quantidade_numeros">Números por jogo</Label>
        <Select value={quantidadeNumeros} onValueChange={setQuantidadeNumeros}>
          <SelectTrigger id="quantidade_numeros" className="w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {apostas.map((item) => (
              <SelectItem key={item.quantidade_numeros} value={item.quantidade_numeros.toString()}>
                {item.quantidade_numeros} números — {formatarMoeda(item.valor)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="quantidade_jogos">Quantidade de jogos</Label>
        <Input
          id="quantidade_jogos"
          type="number"
          min={1}
          max={MAXIMO_DE_JOGOS}
          value={quantidadeJogos}
          onChange={(event) => setQuantidadeJogos(event.target.value)}
          required
          className="w-36"
        />
      </div>

      <Button type="submit" disabled={state.status === "loading"}>
        <Dices />
        {state.status === "loading" ? "Gerando..." : "Gerar jogos"}
      </Button>

      <p className="flex h-9 items-center gap-1 text-sm text-muted-foreground" aria-live="polite">
        Total: <span className="font-semibold text-foreground">{formatarMoeda(total)}</span>
      </p>

      {state.status === "error" ? (
        <p className="w-full text-sm text-destructive">{state.error}</p>
      ) : null}
    </form>
  );
}
