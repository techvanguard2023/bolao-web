"use client";

import { CircleCheck, Loader2, Smartphone } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import type { ConexaoWhatsapp as Conexao } from "@/entities/whatsapp/model/types";
import { useConexaoWhatsapp } from "@/features/manage-whatsapp/model/use-conexao-whatsapp";

export function ConexaoWhatsapp() {
  const { conexao, erro, enviando, recarregar, conectar, desconectar } = useConexaoWhatsapp();

  return (
    <section className="painel p-6 sm:p-8" aria-labelledby="titulo-conexao">
      <h2 id="titulo-conexao" className="mb-5 font-titulo text-2xl font-bold">
        Seu WhatsApp
      </h2>
      <div className="flex flex-col items-start gap-6" aria-live="polite">
        {conexao ? <Situacao conexao={conexao} /> : erro ? null : <Carregando texto="Verificando..." />}

        {erro ? <p className="text-sm text-destructive">{erro}</p> : null}

        <div className="flex flex-wrap gap-2">
          {!conexao && erro ? (
            <Button variant="outline" onClick={recarregar} disabled={enviando}>
              Tentar de novo
            </Button>
          ) : null}
          {conexao?.status === "desconectado" ? (
            <Button onClick={conectar} disabled={enviando}>
              <Smartphone />
              {enviando ? "Conectando..." : "Conectar WhatsApp"}
            </Button>
          ) : null}
          {conexao?.status === "falhou" ? (
            <Button onClick={conectar} disabled={enviando}>
              {enviando ? "Reconectando..." : "Tentar reconectar"}
            </Button>
          ) : null}
          {conexao?.status === "conectado" || conexao?.status === "falhou" ? (
            <ConfirmarExclusaoDialog
              titulo="Desconectar o seu WhatsApp?"
              descricao="Para escolher grupos ou importar membros de novo, será preciso ler o QR code outra vez."
              acao="Desconectar"
              erro={erro}
              onConfirmar={desconectar}
            >
              <Button variant="outline" disabled={enviando}>
                Desconectar
              </Button>
            </ConfirmarExclusaoDialog>
          ) : conexao && conexao.status !== "desconectado" ? (
            <Button variant="outline" onClick={() => void desconectar()} disabled={enviando}>
              Cancelar
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Situacao({ conexao }: { conexao: Conexao }) {
  switch (conexao.status) {
    case "conectado":
      return (
        <p className="flex items-center gap-3 text-lg font-medium">
          <CircleCheck className="size-7 shrink-0 text-primary" />
          <span>
            Conectado
            {conexao.nome ? ` como ${conexao.nome}` : ""}
            {conexao.telefone ? ` (${conexao.telefone})` : ""}
          </span>
        </p>
      );
    case "iniciando":
      return <Carregando texto="Preparando o QR code..." />;
    case "aguardando_qr":
      return (
        <div className="flex flex-wrap items-center gap-8">
          {conexao.qr_code ? (
            // Data URI trocado a cada poucos segundos: não há o que o next/image otimizar.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={conexao.qr_code}
              alt="QR code para conectar o WhatsApp"
              className="size-64 rounded-2xl border bg-white p-3"
            />
          ) : (
            <Carregando texto="Gerando o QR code..." />
          )}
          <ol className="flex max-w-xs list-decimal flex-col gap-3 pl-5">
            <li>Abra o WhatsApp no celular.</li>
            <li>Vá em Dispositivos conectados e toque em Conectar dispositivo.</li>
            <li>Aponte a câmera para este código.</li>
          </ol>
        </div>
      );
    case "requer_passkey":
      return (
        <p className="text-sm">
          O seu WhatsApp pediu uma confirmação por chave de acesso (passkey), que ainda não é
          possível fazer por aqui.
        </p>
      );
    case "falhou":
      return (
        <p className="text-sm">
          A conexão caiu ou o QR code expirou. Tente reconectar; se não voltar, desconecte e conecte
          de novo.
        </p>
      );
    case "desconectado":
      return <p className="text-sm text-muted-foreground">Nenhum WhatsApp conectado.</p>;
  }
}

function Carregando({ texto }: { texto: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" />
      {texto}
    </p>
  );
}
