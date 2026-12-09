import { z } from "zod";

/** Formulario de texto del modo mostrador (React Hook Form + zodResolver). */
export const ordenTextoSchema = z.object({
  texto: z.string().trim().min(3, "Escribe una orden, por ejemplo: vendí 2 colas a 0.75").max(500),
});

export type OrdenTexto = z.infer<typeof ordenTextoSchema>;
