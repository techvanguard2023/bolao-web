import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import { Button } from "@/shared/ui/button";
import { CenaVolante } from "@/widgets/cena-volante/cena-volante";

export default async function LandingPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    redirect("/dashboard");
  }

  return (
    <CenaVolante>
      <h1 className="font-titulo text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
        O bolão inteiro em um só lugar
      </h1>
      <p className="mt-5 text-lg leading-relaxed">
        Organize bolões de Mega-Sena e das demais modalidades da Caixa: grupos, cotas, pagamentos e
        resultados.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" variant="papel">
          <Link href="/login">Entrar</Link>
        </Button>
        <Button asChild size="lg" variant="tinta">
          <Link href="/registro">Criar conta</Link>
        </Button>
      </div>
    </CenaVolante>
  );
}
