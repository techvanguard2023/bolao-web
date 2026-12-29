export type StatusWhatsapp =
  | "desconectado"
  | "iniciando"
  | "aguardando_qr"
  | "conectado"
  | "requer_passkey"
  | "falhou";

export type ConexaoWhatsapp = {
  status: StatusWhatsapp;
  nome: string | null;
  telefone: string | null;
  /** Imagem em data URI, só enquanto espera a leitura. */
  qr_code: string | null;
};

export type GrupoWhatsapp = {
  id: string;
  nome: string;
  /** Nome do bolão que já usa este grupo. */
  bolao: string | null;
};

export type MembroGrupo = {
  telefone: string;
  nome: string | null;
  ja_participa: boolean;
};

export type MembrosGrupo = {
  membros: MembroGrupo[];
  /** Membros cujo número o WhatsApp não revela. */
  sem_telefone: number;
};

export type VincularGrupoInput = { grupo_id: string };

export type ImportarParticipantesInput = {
  participantes: { nome: string; telefone: string }[];
};
