export type ConferenciaSorteio = {
  acertos: string[];
  pontos: number;
  premiado: boolean;
};

export type Jogo = {
  id: number;
  bolao_id: number;
  numeros: string;
  /** Valor da aposta na Caixa; null quando a modalidade não tem preço por quantidade de números. */
  valor: number | null;
  /** Quanto foi pago na aposta; null enquanto o jogo não foi feito. */
  valor_pago: number | null;
  ativo: boolean;
  concurso: number | null;
  /** Um item por sorteio (a Dupla Sena tem dois); null enquanto não há resultado. */
  conferencia: ConferenciaSorteio[] | null;
};

export type CriarJogoInput = {
  numeros: string;
};

export type GerarJogosInput = {
  quantidade_numeros: number;
  quantidade_jogos: number;
};

export type AtualizarJogoInput = Partial<CriarJogoInput> & {
  ativo?: boolean;
  valor_pago?: number | null;
};
