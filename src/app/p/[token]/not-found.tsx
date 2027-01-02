import { Marca } from "@/shared/ui/marca";

export default function LinkInvalido() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-primary px-6 text-center text-primary-foreground">
      <Marca />
      <h1 className="mt-8 font-titulo text-3xl font-extrabold">Este link não vale mais</h1>
      <p className="mt-3 max-w-sm">
        Ele pode ter sido trocado ou copiado pela metade. Peça um novo para quem organiza o bolão.
      </p>
    </main>
  );
}
