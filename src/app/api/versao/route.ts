import { NextResponse } from "next/server";

/** Muda só quando o site é publicado, então a resposta nasce pronta no build. */
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({ versao: process.env.VERSAO_DO_APP });
}
