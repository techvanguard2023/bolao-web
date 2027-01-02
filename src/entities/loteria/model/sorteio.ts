import type { ResultadoLoteria } from "./types";

/** Data do sorteio do concurso, quando a Caixa já a anunciou junto com o último resultado. */
export function dataDoSorteio(
  concurso: number | null,
  ultimoResultado: ResultadoLoteria | null,
): string | null {
  return ultimoResultado !== null && ultimoResultado.numero_concurso_proximo === concurso
    ? ultimoResultado.data_proximo_concurso
    : null;
}

/** A API manda as datas ao meio-dia de Brasília; o sorteio pode ser a qualquer hora desse dia. */
export function aindaNaoChegou(data: string): boolean {
  return new Date(data).getTime() - 12 * 60 * 60 * 1000 > Date.now();
}
