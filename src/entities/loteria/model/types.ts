export type Aposta = {
  quantidade_numeros: number;
  valor: number;
};

export type ResultadoLoteria = {
  modalidade: string;
  concurso: number;
  /** Digitado pelo organizador enquanto a Caixa não publica; só nos resultados de um bolão. */
  manual?: boolean;
  data_apuracao: string | null;
  dezenas: string[];
  dezenas_segundo_sorteio: string[] | null;
  acumulado: boolean;
  valor_acumulado_proximo: number | null;
  data_proximo_concurso: string | null;
  numero_concurso_proximo: number | null;
};

export type NumeroEstatistica = {
  numero: string;
  vezes: number;
  /** Concursos desde a última vez que saiu; 0 quando saiu no último. */
  atraso: number;
};

export type PremiacaoConcurso = {
  concurso: number;
  data: string | null;
  total_premios: number;
  ganhadores: number;
  premio_por_aposta: number;
};

export type EstatisticasLoteria = {
  modalidade: string;
  concursos: number;
  /** Concursos do intervalo que não estão no banco; as contagens não os incluem. */
  concursos_faltando: number;
  primeiro_concurso: number;
  ultimo_concurso: number;
  desde: string | null;
  media: number;
  numeros: NumeroEstatistica[];
  percentual_com_ganhador: number | null;
  maior_premio: PremiacaoConcurso | null;
  maiores_premiacoes: PremiacaoConcurso[];
};
