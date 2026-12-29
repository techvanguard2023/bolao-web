export type Cota = {
  id: number;
  bolao_id: number;
  participante_id: number | null;
  valor: number;
  concurso: number | null;
  data_pagamento: string | null;
};

export type CriarCotaInput = {
  participante_id: number | null;
  valor: number;
  data_pagamento?: string | null;
};

export type AtualizarCotaInput = {
  valor: number;
};

/** Pagamento avisado no grupo do WhatsApp, à espera da confirmação do dono do bolão. */
export type PagamentoPendente = {
  id: number;
  participante_id: number;
  participante_nome: string;
  valor: number;
  created_at: string;
};
