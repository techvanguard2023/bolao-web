export type Participante = {
  id: number;
  bolao_id: number;
  nome: string;
  telefone: string | null;
  quantidade_cotas: number;
  ativo: boolean;
};

export type CriarParticipanteInput = {
  nome: string;
  telefone?: string | null;
  quantidade_cotas?: number;
};

export type AtualizarParticipanteInput = Partial<CriarParticipanteInput> & {
  ativo?: boolean;
};

export type LinkParticipante = {
  token: string;
};

export type SaldoParticipante = {
  total_pago: number;
  cota_base: number;
  quantidade_cotas: number;
  valor_devido: number;
  falta: number;
};
