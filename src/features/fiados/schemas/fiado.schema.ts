import { z } from 'zod';

const validMoneyText = (label: string) =>
  z
    .string({ error: `Escribe ${label}` })
    .trim()
    .min(1, `Escribe ${label}`)
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return Number.isFinite(num) && num > 0;
      },
      { message: `${label} debe ser mayor a $0.00` }
    );

export const abonoSchema = z.object({
  monto: validMoneyText('cuánto te abonó'),
});

export type AbonoFormValues = z.infer<typeof abonoSchema>;

export const nuevoFiadoSchema = z.object({
  cliente: z
    .string({ error: 'Escribe el nombre de quien fió' })
    .trim()
    .min(2, 'Escribe el nombre del cliente'),
  detalle: z
    .string({ error: 'Escribe qué llevó' })
    .trim()
    .min(2, 'Indica qué llevó (ej. Pan y leche)'),
  monto: validMoneyText('el monto fiado'),
});

export type NuevoFiadoFormValues = z.infer<typeof nuevoFiadoSchema>;