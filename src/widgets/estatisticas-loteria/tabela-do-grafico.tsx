import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";

type TabelaDoGraficoProps = {
  colunas: string[];
  linhas: (string | number)[][];
};

/** Os mesmos dados do gráfico em texto, para quem não consegue ler ou passar o mouse nele. */
export function TabelaDoGrafico({ colunas, linhas }: TabelaDoGraficoProps) {
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer text-muted-foreground">Ver em tabela</summary>
      <div className="mt-2 max-h-72 overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {colunas.map((coluna) => (
                <TableHead key={coluna}>{coluna}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {linhas.map((linha) => (
              <TableRow key={linha[0]}>
                {linha.map((celula, index) => (
                  <TableCell key={index} className="tabular-nums">
                    {celula}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </details>
  );
}
