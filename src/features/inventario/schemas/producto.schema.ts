import { z } from 'zod';

const validMoneyText = (label: string, allowZero = false) =>
  z
    .string({ error: `Escribe ${label}` })
    .trim()
    .min(1, `Escribe ${label}`)
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return Number.isFinite(num);
      },
      { message: `Escribe un monto válido en ${label}` }
    )
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return allowZero ? num >= 0 : num > 0;
      },
      {
        message: allowZero
          ? `${label} no puede ser menor a $0.00`
          : `${label} debe ser mayor a $0.00`,
      }
    );

const validIntegerText = (label: string, minValue = 0) =>
  z
    .string({ error: `Escribe ${label}` })
    .trim()
    .min(1, `Escribe ${label}`)
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return Number.isInteger(num);
      },
      { message: `${label} debe ser un número entero (ej. 10)` }
    )
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return num >= minValue;
      },
      { message: `${label} no puede ser menor a ${minValue}` }
    );

export const productoSchema = z.object({
  nombre: z
    .string({ error: 'Escribe el nombre del producto' })
    .trim()
    .min(2, 'El nombre debe tener al menos 2 letras'),
  precioVenta: validMoneyText('el precio de venta', false),
  costo: validMoneyText('el costo', true),
  stock: validIntegerText('la cantidad actual', 0),
  stockMinimo: validIntegerText('el aviso de poco stock', 0),
});

export type ProductoFormValues = z.infer<typeof productoSchema>;

export interface ProductoParsedValues {
  nombre: string;
  precioVenta: number;
  costo: number;
  stock: number;
  stockMinimo: number;
}