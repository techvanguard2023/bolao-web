import type { Jogo } from "@/entities/jogo/model/types";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";

export type ParticipanteNoConcurso = {
  nome: string;
  quantidade_cotas: number;
  valor_devido: number;
  total_pago: number;
};

export type ConcursoEncerrado = {
  concurso: number;
  cota_base: number;
  total_arrecadado: number;
  participantes: ParticipanteNoConcurso[];
  encerrado_em: string;
  resultado: ResultadoLoteria | null;
  jogos: Jogo[];
};

export type DefinirConcursoInput = {
  concurso: number;
};

export type EncerrarConcursoInput = {
  concurso: number;
  proximo_concurso: number;
  copiar_jogos: boolean;
};

export type ConferenciaConcurso = {
  concurso_atual: number | null;
  sorteado: boolean;
};
