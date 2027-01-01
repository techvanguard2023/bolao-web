"use client";

import { MonitorDown } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { instalar, useFormaDeInstalar } from "../model/instalacao";

/** Some quando o app já está aberto como app ou o navegador não permite instalar. */
export function InstalarAppButton() {
  const forma = useFormaDeInstalar();

  if (forma === null) return null;
  if (forma === "direta") return <Botao onClick={() => void instalar()} />;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Botao />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Instalar no iPhone ou iPad</DialogTitle>
          <DialogDescription>
            O ícone do Bolão fica na tela de início. Ao abrir por ele a primeira vez, entre de novo na
            sua conta.
          </DialogDescription>
        </DialogHeader>
        <ol className="list-decimal space-y-2 pl-5 font-medium marker:font-bold">
          <li>Abra este site no Safari.</li>
          <li>Toque em Compartilhar, o quadrado com uma seta para cima.</li>
          <li>Escolha &ldquo;Adicionar à Tela de Início&rdquo;.</li>
          <li>Toque em &ldquo;Adicionar&rdquo;.</li>
        </ol>
      </DialogContent>
    </Dialog>
  );
}

/** No celular fica só o ícone, para caber ao lado de Sair. */
function Botao(props: React.ComponentProps<typeof Button>) {
  return (
    <Button variant="tinta" size="sm" {...props}>
      <MonitorDown />
      <span className="sr-only lg:not-sr-only">Instalar app</span>
    </Button>
  );
}
