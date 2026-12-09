// Punto único para importar los tipos principales del dominio:
// import type { Movimiento, Producto } from "@/shared/types";

export type {
  MetodoPago,
  Movimiento,
  NuevoMovimiento,
  TipoMovimiento,
} from "@/features/caja/schemas/movimiento.schema";
export type { NuevoProducto, Producto, Unidad } from "@/features/inventario/schemas/producto.schema";
export type { EstadoFiado, Fiado, NuevoFiado } from "@/features/fiados/schemas/fiado.schema";
export type { IntencionVoz, ItemVoz, VozOrden } from "@/features/voz-mostrador/schemas/vozOrden.schema";
