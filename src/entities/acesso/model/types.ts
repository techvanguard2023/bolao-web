import type { Jogo } from "@/entities/jogo/model/types";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";
import type { NumeroVotado } from "@/entities/votacao/model/types";

export type ConcursoDoAcesso = {
  concurso: number;
  encerrado_em: string;
  resultado: ResultadoLoteria | null;
  jogos: Jogo[];
};

export type VotacaoDoAcesso = {
  quantidade_numeros: number;
  encerra_em: string;
  aberta: boolean;
  /** Null enquanto a pessoa não votou. */
  meus_numeros: string[] | null;
  /** A contagem só vem depois do prazo. */
  numeros: NumeroVotado[] | null;
};

/** O que o participante vê pelo link pessoal. Nada sobre os outros participantes. */
export type AcessoParticipante = {
  participante: {
    nome: string;
    quantidade_cotas: number;
    valor_devido: number;
    total_pago: number;
    falta: number;
  };
  bolao: {
    id: number;
    nome: string;
    modalidade: string;
    concurso_atual: number | null;
    cota_base: number;
    resultado_atual: ResultadoLoteria | null;
  };
  /** Null quando o organizador não abriu votação neste concurso. */
  votacao: VotacaoDoAcesso | null;
  ultimo_resultado: ResultadoLoteria | null;
  jogos: Jogo[];
  historico: ConcursoDoAcesso[];
};
