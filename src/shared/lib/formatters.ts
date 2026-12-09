export function formatMoney(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `$${safe.toFixed(2)}`;
}

export function calculateUnitProfit(precioVenta: number, costo: number): {
  ganancia: number;
  porcentaje: number;
} {
  const venta = Number.isFinite(precioVenta) ? precioVenta : 0;
  const cost = Number.isFinite(costo) ? costo : 0;
  const ganancia = venta - cost;
  const porcentaje = cost > 0 ? (ganancia / cost) * 100 : venta > 0 ? 100 : 0;
  return { ganancia, porcentaje };
}