"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import { Input } from "@/shared/ui/input";
import type { Bolao } from "@/entities/bolao/model/types";
import type { GrupoWhatsapp } from "@/entities/whatsapp/model/types";
import { ErroWhatsapp } from "./erro-whatsapp";
import { useManageWhatsapp } from "../model/use-manage-whatsapp";

export function VincularGrupoDialog({ bolao }: { bolao: Bolao }) {
  const { state, listarGrupos, vincular, desvincular } = useManageWhatsapp(bolao.id);
  const [aberto, setAberto] = useState(false);
  const [grupos, setGrupos] = useState<GrupoWhatsapp[] | null>(null);
  const [busca, setBusca] = useState("");
  const [escolhido, setEscolhido] = useState<string | null>(null);

  const vinculado = bolao.whatsapp_group_id;
  const carregando = state.status === "loading";
  const termo = busca.trim().toLocaleLowerCase("pt-BR");
  const encontrados = (grupos ?? []).filter(({ nome }) =>
    nome.toLocaleLowerCase("pt-BR").includes(termo),
  );

  async function buscarGrupos(): Promise<void> {
    setGrupos(await listarGrupos());
  }

  function handleOpenChange(abrir: boolean): void {
    setAberto(abrir);
    if (abrir) {
      setBusca("");
      setEscolhido(vinculado);
      setGrupos(null);
      void buscarGrupos();
    }
  }

  async function handleVincular(): Promise<void> {
    if (escolhido && (await vincular(escolhido))) {
      setAberto(false);
    }
  }

  async function handleDesvincular(): Promise<boolean> {
    const ok = (await desvincular()) !== null;
    if (ok) setAberto(false);
    return ok;
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" variant="tinta" className="max-w-xs">
          <MessageCircle />
          <span className="truncate">
            {vinculado
              ? `Grupo: ${bolao.whatsapp_group_name ?? "WhatsApp"}`
              : "Vincular grupo do WhatsApp"}
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Grupo do WhatsApp</DialogTitle>
          <DialogDescription>
            Escolha um dos grupos do seu WhatsApp.
          </DialogDescription>
        </DialogHeader>

        {grupos ? (
          <div className="flex flex-col gap-3">
            <Input
              aria-label="Buscar grupo"
              placeholder="Buscar pelo nome do grupo"
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
            />
            <div className="max-h-72 overflow-y-auto rounded-xl border" role="radiogroup" aria-label="Grupos">
              {encontrados.length === 0 ? (
                <p className="p-4 text-center text-sm text-muted-foreground">
                  {grupos.length === 0
                    ? "Nenhum grupo ainda. Se você acabou de conectar, espere alguns segundos e atualize."
                    : "Nenhum grupo com esse nome."}
                </p>
              ) : (
                encontrados.map((grupo) => {
                  const deOutroBolao = grupo.bolao !== null && grupo.id !== vinculado;
                  return (
                    <label
                      key={grupo.id}
                      className="flex cursor-pointer items-center gap-3 border-b px-3.5 py-3 text-sm last:border-b-0 hover:bg-muted/50 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
                    >
                      <input
                        type="radio"
                        name="grupo_whatsapp"
                        className="h-4 w-4 shrink-0 accent-primary"
                        checked={escolhido === grupo.id}
                        disabled={deOutroBolao}
                        onChange={() => setEscolhido(grupo.id)}
                      />
                      <span className="min-w-0 flex-1 truncate">{grupo.nome}</span>
                      {grupo.bolao !== null ? (
                        <span className="shrink-0 text-muted-foreground">
                          {deOutroBolao ? `Usado em ${grupo.bolao}` : "Vinculado"}
                        </span>
                      ) : null}
                    </label>
                  );
                })
              )}
            </div>
          </div>
        ) : carregando ? (
          <p className="py-6 text-center text-sm text-muted-foreground">Buscando grupos...</p>
        ) : null}

        <ErroWhatsapp state={state} />

        <DialogFooter>
          {vinculado ? (
            <ConfirmarExclusaoDialog
              titulo="Desvincular o grupo deste bolão?"
              descricao={`O robô deixa de atender este bolão em "${bolao.whatsapp_group_name ?? "WhatsApp"}". O grupo continua existindo, e você pode vincular de novo depois.`}
              acao="Desvincular grupo"
              erro={state.status === "error" ? state.error : null}
              onConfirmar={handleDesvincular}
            >
              <Button variant="outline" disabled={carregando}>
                Desvincular
              </Button>
            </ConfirmarExclusaoDialog>
          ) : null}
          {grupos && grupos.length > 0 ? (
            <Button
              onClick={handleVincular}
              disabled={carregando || !escolhido || escolhido === vinculado}
            >
              Vincular grupo
            </Button>
          ) : (
            <Button onClick={buscarGrupos} disabled={carregando}>
              {grupos ? "Atualizar" : "Tentar de novo"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
