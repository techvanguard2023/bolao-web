import type { CSSProperties } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/cn";

const bolaVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full font-titulo font-bold leading-none",
  {
    variants: {
      variant: {
        papel: "bola text-primary",
        acerto: "bola-acerto text-foreground",
        plana: "bg-primary/10 text-foreground",
        vazia: "border-2 border-dashed border-current opacity-50",
      },
      size: {
        sm: "size-8 text-sm",
        md: "size-11 text-lg",
        lg: "size-12 text-xl sm:size-16 sm:text-[1.75rem]",
      },
    },
    defaultVariants: { variant: "papel", size: "md" },
  },
);

type BolaProps = VariantProps<typeof bolaVariants> & {
  numero?: string;
  className?: string;
  /** Posição na fila de chegada; sem ela, a bola já aparece parada. */
  ordem?: number;
};

/** Os intervalos encurtam ao longo da fila, para o grupo chegar como uma onda e não em fila. */
function atrasoDaOrdem(ordem: number): CSSProperties {
  return { animationDelay: `${Math.round(280 * (1 - 0.8 ** ordem))}ms` };
}

export function Bola({ numero, variant, size, className, ordem }: BolaProps) {
  return (
    <span
      aria-hidden={numero === undefined || undefined}
      className={cn(bolaVariants({ variant, size }), ordem !== undefined && "bola-chega", className)}
      style={ordem === undefined ? undefined : atrasoDaOrdem(ordem)}
    >
      {numero}
    </span>
  );
}
