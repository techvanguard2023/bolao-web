import Link from "next/link";
import type { ReactNode } from "react";
import { LogoutButton } from "@/features/auth-logout/ui/logout-button";
import { AvisoDeAtualizacao } from "@/features/avisar-atualizacao/ui/aviso-de-atualizacao";
import { InstalarAppButton } from "@/features/instalar-app/ui/instalar-app-button";
import type { User } from "@/entities/user/model/types";
import { Marca } from "@/shared/ui/marca";
import { NavPrincipal } from "./nav-principal";

type DashboardShellProps = {
  user: User;
  children: ReactNode;
};

export function DashboardShell({ user, children }: DashboardShellProps) {
  return (
    <div className="min-h-screen pb-28 sm:pb-16">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:font-semibold"
      >
        Pular para o conteúdo
      </a>
      <header className="bg-primary text-primary-foreground">
        <div className="conteudo flex h-[4.5rem] items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Marca />
          </Link>
          <NavPrincipal />
          <div className="flex min-w-0 items-center gap-3">
            <p className="hidden max-w-40 truncate text-sm font-medium md:block">{user.name}</p>
            <InstalarAppButton />
            <LogoutButton />
          </div>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <AvisoDeAtualizacao />
    </div>
  );
}
