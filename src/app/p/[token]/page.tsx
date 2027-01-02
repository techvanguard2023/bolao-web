import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAcesso } from "@/entities/acesso/api/acesso-api";
import { ApiError } from "@/shared/api/api-error";
import { PaginaDoParticipante } from "@/widgets/pagina-do-participante/pagina-do-participante";

type AcessoPageProps = {
  params: Promise<{ token: string }>;
};

/** O endereço é a chave de acesso: fica fora dos buscadores e não vai para outros sites. */
export const metadata: Metadata = {
  title: "Seu bolão",
  description: "Veja os jogos e o resultado do seu bolão.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function AcessoPage({ params }: AcessoPageProps) {
  const { token } = await params;

  let acesso;
  try {
    acesso = await getAcesso(token);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  return <PaginaDoParticipante token={token} acesso={acesso} />;
}
