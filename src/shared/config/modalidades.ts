export type Volante = { menor: number; maior: number; colunas: number };

type Modalidade = {
  value: string;
  label: string;
  /** Quantas dezenas a Caixa sorteia. */
  sorteadas: number;
  /** Null quando a aposta não é um conjunto simples de dezenas. Mesmos limites da API. */
  volante: Volante | null;
};

export const MODALIDADES = [
  { value: "megasena", label: "Mega-Sena", sorteadas: 6, volante: { menor: 1, maior: 60, colunas: 10 } },
  { value: "lotofacil", label: "Lotofácil", sorteadas: 15, volante: { menor: 1, maior: 25, colunas: 5 } },
  { value: "quina", label: "Quina", sorteadas: 5, volante: { menor: 1, maior: 80, colunas: 10 } },
  { value: "lotomania", label: "Lotomania", sorteadas: 20, volante: { menor: 0, maior: 99, colunas: 10 } },
  { value: "duplasena", label: "Dupla-Sena", sorteadas: 6, volante: { menor: 1, maior: 50, colunas: 10 } },
  { value: "timemania", label: "Timemania", sorteadas: 7, volante: { menor: 1, maior: 80, colunas: 10 } },
  { value: "diadesorte", label: "Dia de Sorte", sorteadas: 7, volante: { menor: 1, maior: 31, colunas: 8 } },
  { value: "supersete", label: "Super Sete", sorteadas: 7, volante: null },
  { value: "maismilionaria", label: "+Milionária", sorteadas: 6, volante: null },
  { value: "federal", label: "Federal", sorteadas: 5, volante: null },
] as const satisfies readonly Modalidade[];

export type ModalidadeValue = (typeof MODALIDADES)[number]["value"];

export function getModalidade(value: string): Modalidade | undefined {
  return MODALIDADES.find((modalidade) => modalidade.value === value);
}

export function labelModalidade(value: string): string {
  return getModalidade(value)?.label ?? value;
}

const SEM_ESTATISTICAS: readonly string[] = ["supersete", "maismilionaria", "federal"];

export const MODALIDADES_COM_ESTATISTICAS = MODALIDADES.filter(
  ({ value }) => !SEM_ESTATISTICAS.includes(value),
);
