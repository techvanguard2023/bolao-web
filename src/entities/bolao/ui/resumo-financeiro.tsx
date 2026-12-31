import { cn } from "@/shared/lib/cn";
import { ValorVivo } from "@/shared/ui/valor-vivo";

type ResumoFinanceiroProps = {
  arrecadado: number;
  saldoAnterior: number;
  gasto: number;
  saldo: number;
};

/** O dinheiro do bolão lido como uma conta: o que veio, o que entrou, o que saiu e o que fica. */
export function ResumoFinanceiro({ arrecadado, saldoAnterior, gasto, saldo }: ResumoFinanceiroProps) {
  const parcelas = [
    {
      sinal: saldoAnterior < 0 ? "−" : "",
      rotulo: saldoAnterior < 0 ? "Faltou no anterior" : "Sobra anterior",
      valor: Math.abs(saldoAnterior),
    },
    { sinal: "+", rotulo: "Arrecadado", valor: arrecadado },
    { sinal: "−", rotulo: "Gasto com jogos", valor: gasto },
  ];

  return (
    <dl className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
      {parcelas.map(({ sinal, rotulo, valor }) => (
        <div
          key={rotulo}
          className="flex items-baseline justify-between gap-3 sm:flex-1 sm:flex-col sm:justify-center sm:gap-1"
        >
          <dt className="text-sm text-muted-foreground">{rotulo}</dt>
          <dd className="font-titulo text-xl font-semibold sm:text-2xl">
            <span className="mr-1.5 text-muted-foreground">{sinal}</span>
            <ValorVivo valor={valor} />
          </dd>
        </div>
      ))}
      <div
        className={cn(
          "flex items-baseline justify-between gap-3 rounded-xl px-4 py-3 sm:flex-[1.2] sm:flex-col sm:justify-center sm:gap-1 sm:px-6",
          saldo < 0 ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary",
        )}
      >
        <dt className="text-sm font-medium">{saldo < 0 ? "Falta" : "Sobra"}</dt>
        <dd className="font-titulo text-2xl font-extrabold sm:text-4xl">
          <ValorVivo valor={Math.abs(saldo)} />
        </dd>
      </div>
    </dl>
  );
}
