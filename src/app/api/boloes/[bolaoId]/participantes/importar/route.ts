import { NextRequest, NextResponse } from "next/server";
import { importarParticipantes } from "@/entities/whatsapp/api/whatsapp-api";
import type { ImportarParticipantesInput } from "@/entities/whatsapp/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as ImportarParticipantesInput;
  try {
    return NextResponse.json(await importarParticipantes(Number(bolaoId), payload));
  } catch (error) {
    return handleRouteError(error);
  }
}
