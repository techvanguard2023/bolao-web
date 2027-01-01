import { NextResponse } from "next/server";
import { baixarRelatorio } from "@/entities/bolao/api/relatorio-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string; relatorio: string }> };

/** O histórico de um bolão antigo pode levar dezenas de segundos para ser montado. */
export const maxDuration = 60;

export async function GET(_request: Request, { params }: RouteParams) {
  const { bolaoId, relatorio } = await params;
  try {
    const pdf = await baixarRelatorio(Number(bolaoId), relatorio);
    return new NextResponse(pdf.body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": pdf.headers.get("Content-Disposition") ?? "attachment",
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
