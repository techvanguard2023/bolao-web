"use client";

import { CircleCheck, Loader2, Smartphone } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import type { ConexaoWhatsapp as Conexao } from "@/entities/whatsapp/model/types";
import { useConexaoWhatsapp } from "@/features/manage-whatsapp/model/use-conexao-whatsapp";

export function ConexaoWhatsapp() {
  const { conexao, erro, enviando, recarregar, conectar, desconectar } = useConexaoWhatsapp();

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Seu WhatsApp</CardTitle>
        <CardDescription>
          Com ele conectado, você vincula seus bolões aos grupos de que participa e importa os
          membros. Outros usuários não veem os seus grupos.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-4" aria-live="polite">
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
          {conexao && conexao.status !== "desconectado" ? (
            <Button variant="outline" onClick={desconectar} disabled={enviando}>
              {conexao.status === "conectado" ? "Desconectar" : "Cancelar"}
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

function Situacao({ conexao }: { conexao: Conexao }) {
  switch (conexao.status) {
    case "conectado":
      return (
        <p className="flex items-center gap-2">
          <CircleCheck className="h-5 w-5 text-primary" />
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
        <div className="flex flex-wrap items-center gap-6">
          {conexao.qr_code ? (
            // Data URI trocado a cada poucos segundos: não há o que o next/image otimizar.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={conexao.qr_code}
              alt="QR code para conectar o WhatsApp"
              className="h-64 w-64 rounded-md border bg-white p-2"
            />
          ) : (
            <Carregando texto="Gerando o QR code..." />
          )}
          <ol className="flex max-w-xs list-decimal flex-col gap-2 pl-5 text-sm">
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
          A conexão caiu ou o QR code expirou. Tente reconectar; se não voltar, cancele e conecte de
          novo.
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
