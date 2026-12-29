import type { ResultadoLoteria } from "@/entities/loteria/model/types";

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
  /** Soma dos pagamentos do concurso atual. */
  total_arrecadado: number;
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
