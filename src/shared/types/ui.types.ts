export type MovimientoTipo = 'venta' | 'gasto' | 'fiado';

export type StockEstado = 'ok' | 'bajo' | 'agotado';

export type InventarioFiltro = 'todos' | 'por_agotarse';

export type FiadosFiltro = 'pendientes' | 'pagados';

export interface ProductoItem {
  id: string;
  nombre: string;
  precioVenta: number;
  costo: number;
  stock: number;
  stockMinimo: number;
}

export interface FiadoItem {
  id: string;
  cliente: string;
  detalle: string;
  montoPendiente: number;
  fechaTexto: string;
}