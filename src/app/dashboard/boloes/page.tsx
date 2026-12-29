import { listBoloes } from "@/entities/bolao/api/bolao-api";
import { BolaoList } from "@/widgets/bolao-list/bolao-list";

export default async function BoloesPage() {
  const { data: boloes } = await listBoloes();

  return <BolaoList boloes={boloes} />;
}
