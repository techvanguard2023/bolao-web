"use client";

import { useState } from "react";
import { Check, Copy, Link2, MessageCircle, RefreshCw } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import type { Participante } from "@/entities/participante/model/types";
import { useLinkParticipante } from "../model/use-link-participante";

export function LinkParticipanteDialog({ participante }: { participante: Participante }) {
  const { link, erro, carregar, trocar } = useLinkParticipante(participante.id);
  const [copiado, setCopiado] = useState(false);

  function handleOpenChange(abrir: boolean): void {
    setCopiado(false);
    if (abrir) void carregar();
  }

  async function handleCopiar(): Promise<void> {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopiado(true);
    } catch {
      // Sem permissão para copiar: o link está no campo, que se seleciona com um toque.
      setCopiado(false);
    }
  }

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" aria-label={`Link de ${participante.nome}`}>
          <Link2 />
          Link
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="break-words">Link de {participante.nome}</DialogTitle>
          <DialogDescription>
            Mostra os jogos, o resultado e a parte desta pessoa, sem precisar de senha. Quem tiver o link
            entra como ela, então mande só para ela.
          </DialogDescription>
        </DialogHeader>

        <Input
          readOnly
          aria-label="Link do participante"
          value={link ?? (erro ? "" : "Criando o link...")}
          onFocus={(event) => event.target.select()}
        />
        {erro ? (
          <p role="alert" className="text-sm font-medium text-destructive">
            {erro}
          </p>
        ) : null}

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button className="flex-1" onClick={() => void handleCopiar()} disabled={!link}>
            {copiado ? <Check /> : <Copy />}
            {copiado ? "Copiado" : "Copiar link"}
          </Button>
          {link ? (
            <Button asChild variant="outline" className="flex-1">
              <a href={linkDoWhatsapp(participante, link)} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                Enviar no WhatsApp
              </a>
            </Button>
          ) : null}
        </div>

        {link ? (
          <ConfirmarExclusaoDialog
            titulo="Trocar o link?"
            descricao={`O link atual para de funcionar na hora, e ${participante.nome} só volta a entrar com o novo.`}
            acao="Trocar link"
            erro={erro}
            onConfirmar={async () => {
              setCopiado(false);
              return trocar();
            }}
          >
            <Button variant="ghost" size="sm" className="justify-self-start">
              <RefreshCw />
              Trocar link
            </Button>
          </ConfirmarExclusaoDialog>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

/** Sem telefone, o WhatsApp deixa escolher a conversa. */
function linkDoWhatsapp({ nome, telefone }: Participante, link: string): string {
  const mensagem = `Olá, ${nome}! Este é o seu link para acompanhar o bolão: ${link}\n\nEle é só seu, não repasse.`;
  const numero = telefone && telefone.length <= 11 ? `55${telefone}` : (telefone ?? "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
