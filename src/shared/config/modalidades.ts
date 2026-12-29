export const MODALIDADES = [
  { value: "megasena", label: "Mega-Sena" },
  { value: "lotofacil", label: "Lotofácil" },
  { value: "quina", label: "Quina" },
  { value: "lotomania", label: "Lotomania" },
  { value: "duplasena", label: "Dupla-Sena" },
  { value: "timemania", label: "Timemania" },
  { value: "diadesorte", label: "Dia de Sorte" },
  { value: "supersete", label: "Super Sete" },
  { value: "maismilionaria", label: "+Milionária" },
  { value: "federal", label: "Federal" },
] as const;

export type ModalidadeValue = (typeof MODALIDADES)[number]["value"];

export function labelModalidade(value: string): string {
  const encontrada = MODALIDADES.find((modalidade) => modalidade.value === value);
  return encontrada ? encontrada.label : value;
}

const SEM_ESTATISTICAS: readonly string[] = ["supersete", "maismilionaria", "federal"];

export const MODALIDADES_COM_ESTATISTICAS = MODALIDADES.filter(
  ({ value }) => !SEM_ESTATISTICAS.includes(value),
);
