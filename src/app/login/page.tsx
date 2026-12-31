import Link from "next/link";
import { CenaVolante } from "@/widgets/cena-volante/cena-volante";
import { LoginForm } from "@/features/auth-login/ui/login-form";

type LoginPageProps = {
  searchParams: Promise<{ redirect?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { redirect: redirectTo } = await searchParams;

  return (
    <CenaVolante>
      <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-2xl sm:p-9">
        <h1 className="font-titulo text-3xl font-bold">Entrar</h1>
        <p className="mb-7 mt-2 text-muted-foreground">Acesse sua conta para gerenciar seus bolões.</p>
        <LoginForm redirectTo={redirectTo} />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Não tem conta?{" "}
          <Link href="/registro" className="font-semibold text-primary underline-offset-4 hover:underline">
            Criar conta
          </Link>
        </p>
      </div>
    </CenaVolante>
  );
}
