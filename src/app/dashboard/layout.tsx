import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getMe } from "@/entities/user/api/user-api";
import type { User } from "@/entities/user/model/types";
import { ApiError } from "@/shared/api/api-error";
import { DashboardShell } from "@/widgets/dashboard-shell/dashboard-shell";

// O middleware só confere se o cookie existe; aqui tratamos o token que a API já não aceita.
async function getUsuarioLogado(): Promise<User> {
  try {
    const { user } = await getMe();
    return user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login");
    }
    throw error;
  }
}

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getUsuarioLogado();

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
