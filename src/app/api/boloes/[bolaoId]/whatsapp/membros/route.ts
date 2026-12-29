import { NextRequest, NextResponse } from "next/server";
import { listMembros } from "@/entities/whatsapp/api/whatsapp-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    return NextResponse.json(await listMembros(Number(bolaoId)));
  } catch (error) {
    return handleRouteError(error);
  }
}
