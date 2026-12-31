import type { Aposta, ResultadoLoteria } from "@/entities/loteria/model/types";

/** O valor de cada jogo dividido pelas cotas não pode dar menos que uma aposta simples. */
export type RegraDaCota = {
  cotas: number;
  valor_minimo_cota: number;
  /** Um jogo mais barato que isto não pode ser dividido por todas as cotas. */
  valor_minimo_jogo: number;
  /** Null quando nem o maior jogo da loteria comporta tantas cotas. */
  menor_jogo: Aposta | null;
  /** Saldo menos os jogos permitidos que ainda serão feitos. */
  dinheiro_livre: number;
  /** O jogo com mais números que o dinheiro livre paga. */
  sugestao: Aposta | null;
};

export type Bolao = {
  id: number;
  nome: string;
  modalidade: string;
  ativo: boolean;
  cota_base: number;
  /** Null quando a Caixa não informou o próximo concurso. */
  concurso_atual: number | null;
  /** Resultado do concurso atual, null antes do sorteio. Não vem na listagem de bolões. */
  resultado_atual?: ResultadoLoteria | null;
  /** Null sem cotas ou quando a regra não vale para a loteria. Não vem na listagem de bolões. */
  regra_da_cota?: RegraDaCota | null;
  /** Soma dos pagamentos do concurso atual. */
  total_arrecadado: number;
  /** Sobra trazida do concurso anterior; negativa quando os jogos custaram mais que o arrecadado. */
  saldo_anterior: number;
  /** Soma do que foi pago nos jogos feitos do concurso atual. */
  total_gasto: number;
  /** Sobra anterior mais o arrecadado, menos o gasto com jogos. */
  saldo: number;
  participantes_count: number;
  /** Participantes com pelo menos um pagamento no concurso atual. */
  pagantes_count: number;
  whatsapp_group_id: string | null;
  whatsapp_group_name: string | null;
  created_at: string;
};

export type CriarBolaoInput = {
  nome: string;
  modalidade: string;
  cota_base: number;
  criar_grupo_whatsapp: boolean;
  whatsapp_group_name?: string;
};

export type AtualizarBolaoInput = Partial<CriarBolaoInput> & {
  ativo?: boolean;
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};
