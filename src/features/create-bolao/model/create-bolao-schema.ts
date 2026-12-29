import { z } from "zod";

export const createBolaoSchema = z
  .object({
    nome: z.string().min(2, "Informe um nome para o bolão."),
    modalidade: z.string().min(1, "Selecione uma modalidade."),
    cota_base: z.coerce.number().positive("A cota base deve ser maior que zero."),
    criar_grupo_whatsapp: z.boolean(),
    whatsapp_group_name: z.string().optional(),
  })
  .refine(
    (data) => !data.criar_grupo_whatsapp || Boolean(data.whatsapp_group_name?.trim()),
    {
      message: "Informe o nome do grupo do WhatsApp.",
      path: ["whatsapp_group_name"],
    },
  );

export type CreateBolaoFormValues = z.infer<typeof createBolaoSchema>;
