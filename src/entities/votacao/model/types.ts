export type NumeroVotado = { numero: string; votos: number };

/** Votação dos números do concurso atual, vista pelo organizador. */
export type Votacao = {
  concurso: number;
  /** Quantos números cada pessoa marca. */
  quantidade_numeros: number;
  encerra_em: string;
  aberta: boolean;
  /** Quantos participantes ativos já votaram. */
  votos: number;
  participantes: number;
  /** Nomes de quem ainda não votou. */
  faltam: string[];
  /** Do mais votado ao menos votado, só os que receberam voto. */
  numeros: NumeroVotado[];
  /** Se o robô avisa o grupo sozinho, na abertura e perto do prazo. */
  avisar_grupo: boolean;
  abertura_avisada_em: string | null;
  lembrete_em: string | null;
  /** Por que o último aviso não saiu; null quando deu certo. */
  erro_do_aviso: string | null;
};

export type SalvarVotacaoInput = {
  quantidade_numeros: number;
  encerra_em: string;
  avisar_grupo?: boolean;
};

export type SugestaoDeJogo = {
  numeros: string;
  /** Os que entraram por sorteio, no desempate ou por falta de números votados. */
  sorteados: string[];
};
