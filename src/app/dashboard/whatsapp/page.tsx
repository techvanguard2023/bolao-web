import { Faixa } from "@/shared/ui/faixa";
import { ConexaoWhatsapp } from "@/widgets/conexao-whatsapp/conexao-whatsapp";

export default function WhatsappPage() {
  return (
    <>
      <Faixa>
        <h1 className="font-titulo text-4xl font-extrabold tracking-tight sm:text-5xl">WhatsApp</h1>
        <p className="mt-3 max-w-[56ch] leading-relaxed">
          Com ele conectado, você vincula seus bolões aos grupos de que participa e importa os
          membros. Outros usuários não veem os seus grupos.
        </p>
      </Faixa>
      <div className="conteudo relative -mt-14">
        <ConexaoWhatsapp />
      </div>
    </>
  );
}
