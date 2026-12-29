import Link from "next/link";
import type { ManageWhatsappState } from "../model/use-manage-whatsapp";

export function ErroWhatsapp({ state }: { state: ManageWhatsappState }) {
  if (state.status !== "error") return null;

  return (
    <p className="text-sm text-destructive">
      {state.error}{" "}
      {state.semConexao ? (
        <Link href="/dashboard/whatsapp" className="font-medium text-primary underline">
          Conectar agora
        </Link>
      ) : null}
    </p>
  );
}
