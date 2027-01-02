"use client";

import { Megaphone } from "lucide-react";
import { formatarPrazo } from "@/shared/lib/formatar-data";
import { Button } from "@/shared/ui/button";
import { useManageVotacao } from "@/features/manage-votacao/model/use-manage-votacao";
import type { Votacao } from "@/entities/votacao/model/types";

type AvisosNoGrupoProps = { bolaoId: number; grupo: string; votacao: Votacao };

/** O que o robô já avisou nesta votação, com o botão para avisar na hora. */
export function AvisosNoGrupo({ bolaoId, grupo, votacao }: AvisosNoGrupoProps) {
  const { enviando, erro, avisar } = useManageVotacao(bolaoId);
  const falha = erro ?? votacao.erro_do_aviso;

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
      <div className="min-w-0 flex-1 basis-64">
        <p className="break-words font-semibold">Avisos no grupo {grupo}</p>
        <p className="text-sm text-muted-foreground">{situacao(votacao)}</p>
        {falha ? (
          <p className="mt-1 text-sm font-medium text-destructive" role="alert">
            O último aviso não foi enviado. {falha}
          </p>
        ) : null}
      </div>
      <Button size="sm" variant="outline" onClick={() => void avisar()} disabled={enviando}>
        <Megaphone />
        {enviando ? "Enviando..." : votacao.abertura_avisada_em ? "Enviar lembrete" : "Avisar que abriu"}
      </Button>
    </div>
  );
}

function situacao({ avisar_grupo, abertura_avisada_em, lembrete_em, erro_do_aviso }: Votacao): string {
  const abertura = abertura_avisada_em
    ? `Abertura avisada ${formatarPrazo(abertura_avisada_em)}.`
    : "Abertura ainda não avisada.";
  if (lembrete_em) {
    return erro_do_aviso ? abertura : `${abertura} Lembrete enviado ${formatarPrazo(lembrete_em)}.`;
  }
  return `${abertura} ${
    avisar_grupo ? "O lembrete sai cerca de 2 horas antes do prazo, se faltar alguém." : "O lembrete automático está desligado."
  }`;
}
