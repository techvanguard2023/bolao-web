"use client";

import { startTransition, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/ui/button";
import { CampoSenha } from "@/shared/ui/campo-senha";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { registerAction, type RegisterActionState } from "../model/register-action";
import { registerSchema, type RegisterFormValues } from "../model/register-schema";

const initialState: RegisterActionState = { status: "idle" };

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction, initialState);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onSubmit",
  });

  const onValid = handleSubmit((values) => {
    const formData = new FormData();
    formData.set("name", values.name);
    formData.set("email", values.email);
    formData.set("password", values.password);
    formData.set("password_confirmation", values.password_confirmation);
    startTransition(() => formAction(formData));
  });

  return (
    <form onSubmit={onValid} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Nome</Label>
        <Input id="name" autoComplete="name" placeholder="Seu nome completo" {...register("name")} />
        {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          {...register("email")}
        />
        {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Senha</Label>
        <CampoSenha id="password" autoComplete="new-password" {...register("password")} />
        {errors.password ? (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password_confirmation">Confirmar senha</Label>
        <CampoSenha
          id="password_confirmation"
          autoComplete="new-password"
          {...register("password_confirmation")}
        />
        {errors.password_confirmation ? (
          <p className="text-sm text-destructive">{errors.password_confirmation.message}</p>
        ) : null}
      </div>

      {state.status === "error" ? <p className="text-sm text-destructive">{state.error}</p> : null}

      <Button type="submit" size="lg" className="mt-2" disabled={isPending}>
        {isPending ? "Criando conta..." : "Criar conta"}
      </Button>
    </form>
  );
}
