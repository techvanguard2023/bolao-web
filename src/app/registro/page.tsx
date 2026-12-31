import Link from "next/link";
import { CenaVolante } from "@/widgets/cena-volante/cena-volante";
import { RegisterForm } from "@/features/auth-register/ui/register-form";

export default function RegistroPage() {
  return (
    <CenaVolante>
      <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-2xl sm:p-9">
        <h1 className="font-titulo text-3xl font-bold">Criar conta</h1>
        <p className="mb-7 mt-2 text-muted-foreground">Cadastre-se para criar e gerenciar seus próprios bolões.</p>
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Já tem conta?{" "}
          <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </CenaVolante>
  );
}
