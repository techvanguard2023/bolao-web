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
  saldo_anterior: number;
  /** Null nos concursos encerrados antes de o sistema controlar os gastos. */
  total_gasto: number | null;
  saldo: number | null;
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
  /** Valor da cota a partir do próximo concurso. */
  cota_base: number;
};

export type InformarResultadoInput = {
  concurso: number;
  dezenas: string;
  /** Só na Dupla-Sena. */
  dezenas_segundo_sorteio?: string;
};

export type ConferenciaConcurso = {
  concurso_atual: number | null;
  /** Se o resultado oficial já saiu; o informado à mão não conta. */
  sorteado: boolean;
};
