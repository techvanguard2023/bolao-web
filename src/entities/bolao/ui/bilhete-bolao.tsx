"use client";

import Link, { useLinkStatus } from "next/link";
import { ArrowRight, LoaderCircle, MessageCircle } from "lucide-react";
import { labelModalidade } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { Badge } from "@/shared/ui/badge";
import type { Bolao } from "../model/types";

/** Acima disto, os quadradinhos ficam pequenos demais para contar. */
const MAXIMO_DE_QUADROS = 60;

function resumoPagantes({ pagantes_count, participantes_count }: Bolao): string {
  if (participantes_count === 0) return "Sem participantes";
  return `${pagantes_count} de ${participantes_count} ${pagantes_count === 1 ? "pagou" : "pagaram"}`;
}

/** O bolão como um bilhete na cor da loteria: em cima o jogo, no canhoto o dinheiro. */
export function BilheteBolao({ bolao }: { bolao: Bolao }) {
  const mostrarQuadros =
    bolao.participantes_count > 0 && bolao.participantes_count <= MAXIMO_DE_QUADROS;

  return (
    <Link
      href={`/dashboard/boloes/${bolao.id}`}
      data-modalidade={bolao.modalidade}
      className="painel group flex h-full flex-col transition-transform duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:scale-[0.985]"
    >
      <div className="relative isolate overflow-hidden rounded-t-2xl bg-primary p-5 text-primary-foreground">
        <div className="papel-volante absolute inset-0 -z-10" aria-hidden />
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 font-titulo text-2xl font-bold leading-tight">{bolao.nome}</h3>
          <Seta />
        </div>
        <p className="mt-1 text-sm font-medium">
          {labelModalidade(bolao.modalidade)}
          {bolao.concurso_atual !== null ? `, concurso ${bolao.concurso_atual}` : ""}
        </p>
      </div>

      {/* O picote: dois meios-furos na cor do fundo e a linha entre eles. */}
      <div className="relative h-0" aria-hidden>
        <span className="absolute -left-2 -top-2 size-4 rounded-full bg-background" />
        <span className="absolute -right-2 -top-2 size-4 rounded-full bg-background" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">Arrecadado</p>
            <p className="font-titulo text-3xl font-bold leading-tight">
              {formatarMoeda(bolao.total_arrecadado)}
            </p>
          </div>
          {bolao.ativo ? null : <Badge variant="secondary">Inativo</Badge>}
        </div>

        <div>
          <p className="text-sm font-medium">{resumoPagantes(bolao)}</p>
          {mostrarQuadros ? (
            <div className="mt-2 flex flex-wrap gap-1" aria-hidden>
              {Array.from({ length: bolao.participantes_count }, (_, indice) => (
                <span
                  key={indice}
                  className={cn(
                    "size-3 rounded-[4px]",
                    indice < bolao.pagantes_count ? "bg-primary" : "bg-primary/15",
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>

        <p className="mt-auto flex items-center justify-between gap-3 border-t border-dashed pt-3 text-sm text-muted-foreground">
          <span>Cota de {formatarMoeda(bolao.cota_base)}</span>
          {bolao.whatsapp_group_id ? (
            <span className="flex min-w-0 items-center gap-1.5">
              <MessageCircle className="size-4 shrink-0" aria-label="Grupo do WhatsApp" />
              <span className="truncate">{bolao.whatsapp_group_name ?? "WhatsApp"}</span>
            </span>
          ) : null}
        </p>
      </div>
    </Link>
  );
}

function Seta() {
  const { pending } = useLinkStatus();

  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-black/20 transition-colors duration-150 group-hover:bg-white group-hover:text-primary">
      {pending ? (
        <LoaderCircle className="espera-navegacao size-4" />
      ) : (
        <ArrowRight className="size-4" />
      )}
    </span>
  );
}
