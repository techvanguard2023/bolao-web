"use client";

import Link, { useLinkStatus } from "next/link";
import { LoaderCircle } from "lucide-react";
import { MODALIDADES_COM_ESTATISTICAS } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";

export function SeletorLoteria({
  modalidade,
  ultimos,
}: {
  modalidade: string;
  ultimos: number | null;
}) {
  return (
    <nav
      aria-label="Escolher loteria"
      className="-mx-4 flex gap-1 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {MODALIDADES_COM_ESTATISTICAS.map(({ value, label }) => (
        <Link
          key={value}
          href={`/dashboard?modalidade=${value}${ultimos === null ? "" : `&ultimos=${ultimos}`}`}
          scroll={false}
          aria-current={value === modalidade ? "true" : undefined}
          className={cn(
            "flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-[transform,background-color] duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-white active:scale-[0.97]",
            value === modalidade ? "bg-white text-primary" : "hover:bg-black/20",
          )}
        >
          {label}
          <Espera />
        </Link>
      ))}
    </nav>
  );
}

function Espera() {
  const { pending } = useLinkStatus();
  return pending ? <LoaderCircle className="espera-navegacao size-4" /> : null;
}
