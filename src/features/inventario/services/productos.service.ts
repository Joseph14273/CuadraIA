import { ProductoItem, StockEstado } from '../../../shared/types/ui.types';

export const INITIAL_PRODUCTOS: ProductoItem[] = [
  {
    id: '1',
    nombre: 'Arroz 1 kg',
    precioVenta: 2.5,
    costo: 1.4,
    stock: 15,
    stockMinimo: 4,
  },
  {
    id: '2',
    nombre: 'Aceite Girasol 1 L',
    precioVenta: 4.2,
    costo: 2.9,
    stock: 2,
    stockMinimo: 3,
  },
  {
    id: '3',
    nombre: 'Huevos AA x12',
    precioVenta: 3.1,
    costo: 2.2,
    stock: 0,
    stockMinimo: 2,
  },
];

export function getStockEstado(stock: number, stockMinimo: number): StockEstado {
  if (stock <= 0) return 'agotado';
  if (stock <= stockMinimo) return 'bajo';
  return 'ok';
}

export function getStockLabel(stock: number, stockMinimo: number): string {
  const estado = getStockEstado(stock, stockMinimo);
  if (estado === 'agotado') return '¡Se acabó!';
  if (estado === 'bajo') return `Quedan ${stock} · ¡Poco!`;
  return `Quedan ${stock}`;
}