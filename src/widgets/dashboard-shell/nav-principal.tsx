"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { ChartNoAxesColumn, LoaderCircle, MessageCircle, Ticket, type LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/cn";

const ITENS = [
  { href: "/dashboard", label: "Dashboard", icone: ChartNoAxesColumn },
  { href: "/dashboard/boloes", label: "Meus Bolões", icone: Ticket },
  { href: "/dashboard/whatsapp", label: "WhatsApp", icone: MessageCircle },
];

/** No computador fica no topo; no celular, embaixo, ao alcance do polegar. */
export function NavPrincipal() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu principal"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t bg-card px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 text-muted-foreground sm:static sm:justify-start sm:gap-1 sm:rounded-full sm:border-0 sm:bg-black/20 sm:p-1 sm:text-white"
    >
      {ITENS.map(({ href, label, icone }) => {
        // As páginas de bolão ficam abaixo de /dashboard, que por isso só vale na rota exata.
        const ativo =
          pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            href={href}
            aria-current={ativo ? "page" : undefined}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-xs font-semibold transition-[transform,background-color,color] duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.97] sm:h-9 sm:flex-none sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:py-0 sm:text-sm sm:focus-visible:outline-white",
              ativo ? "text-primary sm:bg-white" : "sm:hover:bg-black/20",
            )}
          >
            <Icone icone={icone} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function Icone({ icone: IconeDoItem }: { icone: LucideIcon }) {
  const { pending } = useLinkStatus();

  return pending ? (
    <LoaderCircle className="espera-navegacao size-5 sm:size-4" />
  ) : (
    <IconeDoItem className="size-5 sm:size-4" />
  );
}
