import { ConexaoWhatsapp } from "@/widgets/conexao-whatsapp/conexao-whatsapp";

export default function WhatsappPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">WhatsApp</h1>
      <ConexaoWhatsapp />
    </div>
  );
}
