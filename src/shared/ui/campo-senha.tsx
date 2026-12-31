"use client";

import { forwardRef, useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared/lib/cn";

/** Campo de senha com um botão para mostrar ou esconder o que foi digitado. */
export const CampoSenha = forwardRef<HTMLInputElement, Omit<ComponentProps<typeof Input>, "type">>(
  function CampoSenha({ className, ...props }, ref) {
    const [visivel, setVisivel] = useState(false);
    const rotulo = visivel ? "Esconder senha" : "Mostrar senha";
    const Icone = visivel ? EyeOff : Eye;

    return (
      <div className="relative">
        <Input
          ref={ref}
          type={visivel ? "text" : "password"}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          // O Edge põe um botão próprio no campo, que ficaria por baixo deste.
          className={cn("pr-11 [&::-ms-reveal]:hidden", className)}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-0.5 top-0.5 text-muted-foreground"
          aria-label={rotulo}
          aria-controls={props.id}
          title={rotulo}
          onClick={() => setVisivel((atual) => !atual)}
        >
          <Icone />
        </Button>
      </div>
    );
  },
);
