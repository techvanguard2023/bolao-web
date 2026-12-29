import { NextResponse } from "next/server";
import {
  conectarWhatsapp,
  desconectarWhatsapp,
  getConexao,
} from "@/entities/whatsapp/api/whatsapp-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

export async function GET() {
  try {
    return NextResponse.json(await getConexao());
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST() {
  try {
    return NextResponse.json(await conectarWhatsapp());
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE() {
  try {
    await desconectarWhatsapp();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
