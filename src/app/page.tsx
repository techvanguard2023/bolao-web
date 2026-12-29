import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";

export default async function LandingPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Bolão Web</h1>
      <p className="max-w-md text-muted-foreground">
        Organize bolões de Mega-Sena e das demais modalidades da Caixa: grupos, cotas, pagamentos e
        resultados, tudo em um só lugar.
      </p>
      <div className="flex gap-3">
        <Link
          href="/login"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Entrar
        </Link>
        <Link
          href="/registro"
          className="inline-flex h-10 items-center justify-center rounded-md border border-border px-4 text-sm font-medium hover:bg-muted"
        >
          Criar conta
        </Link>
      </div>
    </main>
  );
}
