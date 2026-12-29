import Link from "next/link";
import type { ReactNode } from "react";
import { LogoutButton } from "@/features/auth-logout/ui/logout-button";
import type { User } from "@/entities/user/model/types";
import { NavPrincipal } from "./nav-principal";

type DashboardShellProps = {
  user: User;
  children: ReactNode;
};

export function DashboardShell({ user, children }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-64 flex-col justify-between border-r border-border bg-card p-4">
        <div className="flex flex-col gap-6">
          <Link href="/dashboard" className="text-lg font-bold">
            Bolão Web
          </Link>
          <NavPrincipal />
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <p className="truncate text-sm text-muted-foreground">{user.name}</p>
          <LogoutButton />
        </div>
      </aside>
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
