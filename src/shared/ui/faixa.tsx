import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

/** O campo colorido que continua o topo do site; o primeiro painel da página sobe por cima dele. */
export function Faixa({
  children,
  className,
  rasa = false,
}: {
  children: ReactNode;
  className?: string;
  /** Sem a sobra de baixo, quando nada sobe por cima. */
  rasa?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative isolate bg-primary pt-8 text-primary-foreground sm:pt-12",
        rasa ? "pb-10 sm:pb-12" : "pb-24",
      )}
    >
      <div className="papel-volante absolute inset-0 -z-10" aria-hidden />
      <div className={cn("conteudo", className)}>{children}</div>
    </div>
  );
}
