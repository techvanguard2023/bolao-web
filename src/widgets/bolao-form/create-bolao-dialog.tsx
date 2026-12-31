"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Plus } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { MODALIDADES } from "@/shared/config/modalidades";
import { useCreateBolao } from "@/features/create-bolao/model/use-create-bolao";
import {
  createBolaoSchema,
  type CreateBolaoFormValues,
} from "@/features/create-bolao/model/create-bolao-schema";

export function CreateBolaoDialog() {
  const [open, setOpen] = useState(false);
  const { state, createBolao, reset } = useCreateBolao();
  const {
    control,
    register,
    handleSubmit,
    watch,
    reset: resetForm,
    formState: { errors },
  } = useForm<CreateBolaoFormValues>({
    resolver: zodResolver(createBolaoSchema),
    defaultValues: {
      nome: "",
      modalidade: MODALIDADES[0].value,
      cota_base: 10,
      criar_grupo_whatsapp: false,
      whatsapp_group_name: "",
    },
  });

  const criarGrupo = watch("criar_grupo_whatsapp");

  function handleOpenChange(nextOpen: boolean): void {
    setOpen(nextOpen);
    if (!nextOpen) {
      reset();
      resetForm();
    }
  }

  const onValid = handleSubmit(async (values) => {
    const bolao = await createBolao(values);
    if (bolao) {
      handleOpenChange(false);
    }
  });

  return (
    <>
      <Button variant="papel" size="lg" onClick={() => setOpen(true)}>
        <Plus />
        Novo bolão
      </Button>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Novo bolão</DialogTitle>
          </DialogHeader>

          <form onSubmit={onValid} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="nome">Nome do bolão</Label>
              <Input id="nome" placeholder="Bolão do escritório" {...register("nome")} />
              {errors.nome ? <p className="text-sm text-destructive">{errors.nome.message}</p> : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="modalidade">Modalidade</Label>
              <Controller
                control={control}
                name="modalidade"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="modalidade" ref={field.ref} onBlur={field.onBlur}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MODALIDADES.map((modalidade) => (
                        <SelectItem key={modalidade.value} value={modalidade.value}>
                          {modalidade.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="cota_base">Valor da cota base (R$)</Label>
              <Input id="cota_base" type="number" step="0.01" min="0" {...register("cota_base")} />
              {errors.cota_base ? (
                <p className="text-sm text-destructive">{errors.cota_base.message}</p>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <input
                id="criar_grupo_whatsapp"
                type="checkbox"
                className="h-4 w-4 rounded border-input"
                {...register("criar_grupo_whatsapp")}
              />
              <Label htmlFor="criar_grupo_whatsapp" className="font-normal">
                Criar grupo no WhatsApp automaticamente
              </Label>
            </div>

            {criarGrupo ? (
              <div className="flex flex-col gap-2">
                <Label htmlFor="whatsapp_group_name">Nome do grupo</Label>
                <Input
                  id="whatsapp_group_name"
                  placeholder="Bolão Mega-Sena 2026"
                  {...register("whatsapp_group_name")}
                />
                {errors.whatsapp_group_name ? (
                  <p className="text-sm text-destructive">{errors.whatsapp_group_name.message}</p>
                ) : null}
              </div>
            ) : null}

            {state.status === "error" ? (
              <p className="text-sm text-destructive">{state.error}</p>
            ) : null}

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={state.status === "loading"}>
                {state.status === "loading" ? "Criando..." : "Criar bolão"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
