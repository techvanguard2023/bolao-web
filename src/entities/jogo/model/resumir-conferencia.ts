import type { Jogo } from "./types";

/** Null quando nenhum jogo ativo foi conferido. */
export function resumirConferencia(jogos: Jogo[]): { premiados: number; texto: string } | null {
  const conferidos = jogos.filter((jogo) => jogo.ativo && jogo.conferencia !== null);
  if (conferidos.length === 0) return null;

  const premiados = conferidos.filter((jogo) =>
    jogo.conferencia!.some((sorteio) => sorteio.premiado),
  ).length;
  const melhor = Math.max(
    ...conferidos.flatMap((jogo) => jogo.conferencia!.map((sorteio) => sorteio.pontos)),
  );
  const pontos = `Maior pontuação: ${melhor} ${melhor === 1 ? "ponto" : "pontos"}.`;

  if (premiados === 0) return { premiados, texto: `Nenhum jogo premiado. ${pontos}` };
  return {
    premiados,
    texto: `${premiados} ${premiados === 1 ? "jogo premiado" : "jogos premiados"}! ${pontos}`,
  };
}
