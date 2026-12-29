import { NextResponse } from "next/server";
import { listGrupos } from "@/entities/whatsapp/api/whatsapp-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

export async function GET() {
  try {
    return NextResponse.json(await listGrupos());
  } catch (error) {
    return handleRouteError(error);
  }
}
