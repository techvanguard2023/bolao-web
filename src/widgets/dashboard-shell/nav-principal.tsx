"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MessageCircle, Ticket } from "lucide-react";
import { cn } from "@/shared/lib/cn";

const ITENS = [
  { href: "/dashboard", label: "Dashboard", icone: LayoutDashboard },
  { href: "/dashboard/boloes", label: "Meus Bolões", icone: Ticket },
  { href: "/dashboard/whatsapp", label: "WhatsApp", icone: MessageCircle },
];

export function NavPrincipal() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1" aria-label="Menu principal">
      {ITENS.map(({ href, label, icone: Icone }) => {
        // As páginas de bolão ficam abaixo de /dashboard, que por isso só vale na rota exata.
        const ativo =
          pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            href={href}
            aria-current={ativo ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted",
              ativo ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icone className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
