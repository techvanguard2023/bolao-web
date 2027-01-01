/** Três rajadas vindas dos dois lados da tela. Não faz nada para quem pediu menos movimento. */
export async function soltarConfete(): Promise<void> {
  // Só é baixado na hora da festa: a maioria das visitas não tem prêmio.
  const { default: confetti } = await import("canvas-confetti");

  const rajada = (): void => {
    for (const lado of [0, 1]) {
      void confetti({
        particleCount: 70,
        angle: lado === 0 ? 60 : 120,
        spread: 65,
        startVelocity: 55,
        origin: { x: lado, y: 0.75 },
        colors: ["#ffcb29", "#ffffff", "#12a86b", "#d6336c", "#3b82f6"],
        disableForReducedMotion: true,
      });
    }
  };

  rajada();
  setTimeout(rajada, 450);
  setTimeout(rajada, 900);
}
