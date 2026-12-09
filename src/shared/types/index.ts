// Punto único para importar los tipos principales del dominio:
// import type { Movimiento, OperacionVoz } from "@/shared/types";

export type {
  ActualizarMovimiento,
  Movimiento,
  NuevoMovimiento,
  OrigenMovimiento,
  TipoMovimiento,
} from "@/features/caja/schemas/movimiento.schema";
export type {
  ActualizarProducto,
  NuevoProducto,
  Producto,
  Unidad,
} from "@/features/inventario/schemas/producto.schema";
export type { ActualizarFiado, EstadoFiado, Fiado, NuevoFiado } from "@/features/fiados/schemas/fiado.schema";
export type { OperacionVoz, TipoOperacionVoz, VozOrden } from "@/features/voz-mostrador/schemas/vozOrden.schema";
export type { FiadoLibreta, ProductoInventario } from "@/features/voz-mostrador/schemas/tablasNegocio.schema";
