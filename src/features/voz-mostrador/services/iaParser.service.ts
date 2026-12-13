import { generarJSON, type AudioIA, type ProveedorIA } from "@/shared/lib/ia";
import { capitalizarNombre, redondearDinero } from "@/shared/lib/texto";

import type { ProductoInventario } from "../schemas/tablasNegocio.schema";
import { vozOrdenSchema, type OperacionVoz } from "../schemas/vozOrden.schema";

/** Operación lista para ejecutar: total siempre calculado y cliente con mayúsculas. */
export type OperacionInterpretada = Omit<OperacionVoz, "total"> & { total: number };

export type OrdenInterpretada = {
  /** Texto de la orden: el escrito, o lo que la IA escuchó en el audio. */
  transcripcion: string;
  operaciones: OperacionInterpretada[];
  respuestaHablada: string;
  proveedor: ProveedorIA;
};

const MAX_PRODUCTOS_EN_PROMPT = 150;

const INSTRUCCIONES = `Eres "Cuadra", el asistente de caja de una tienda de barrio en Ecuador (moneda: dólares).
El dueño te dicta en español coloquial lo que vendió, gastó, fió o le abonaron. Extrae TODAS las operaciones.

Devuelve SOLO este JSON:
{
  "transcripcion": "lo que dijo el dueño, palabra por palabra",
  "operaciones": [
    {
      "tipo": "venta" | "gasto" | "fiado" | "abono",
      "concepto": "nombre corto del producto o gasto, en singular",
      "producto_id": "id del inventario si coincide, si no null",
      "cantidad": número,
      "precio_unitario": número,
      "total": número,
      "cliente": "nombre del cliente o null"
    }
  ],
  "respuesta_hablada": "texto corto para leer en voz alta"
}

Reglas:
- "vendí", "se llevó", "cobré", "despaché" → venta.
- "pagué", "compré", "gasté", "pagué la luz" → gasto. "pagué 5 de aceite" = concepto "aceite", cantidad 1, precio_unitario 5.
- "fié", "le fié", "se llevó fiado", "me queda debiendo" → fiado (cliente obligatorio).
- "me abonó", "me pagó lo que debía", "me dio X a cuenta" → abono: concepto "Abono", cantidad 1, precio_unitario = total = monto, cliente obligatorio.
- "3 empanadas a 1.25" → precio_unitario 1.25 (precio por unidad). "3 empanadas por 3.75" o "todo por 3.75" → total 3.75 y precio_unitario = total / cantidad.
- Si no dice el precio y el producto está en el INVENTARIO, usa su precio_venta y su id en producto_id.
- Si coincide con un producto del inventario aunque cambie el plural o diga solo parte del nombre, usa ese id.
- Si no dice el precio y el producto NO está en el inventario, NO incluyas esa operación y pide el precio en respuesta_hablada.
- Números en palabras → dígitos: "un dólar veinticinco" = 1.25, "cincuenta centavos" = 0.5, "a dólar" = 1, "media docena" = 6.
- Ignora la palabra de activación "Cuadra" al inicio.
- Si la orden viene en un AUDIO, primero escúchala y escribe en "transcripcion" lo que dijo; luego extrae las operaciones.
  Si el audio está vacío, es solo ruido o no se entiende, "operaciones": [] y pide que lo repita.
- Si no entiendes nada, "operaciones": [] y en respuesta_hablada pide que lo repita con un ejemplo.

respuesta_hablada: máximo 2 oraciones, amable y natural, como un ayudante de confianza. Resume lo registrado con montos
("Listo, anoté 3 empanadas por 3 dólares 75 y le fié 2 jugos a Carlos."). Sin emojis, sin markdown, sin símbolo $: di "dólares".`;

/**
 * Interpreta una orden dictada y devuelve operaciones validadas con Zod.
 * Usa Gemini y, si falla, OpenRouter (ver shared/lib/ia.ts).
 */
export async function interpretarOrdenVoz(
  textoTranscrito: string,
  inventarioActual: ProductoInventario[],
): Promise<OrdenInterpretada> {
  const texto = textoTranscrito.trim();
  if (!texto) throw new Error("No escuché ninguna orden. Inténtalo de nuevo.");

  const mensaje = `${bloqueInventario(inventarioActual)}\n\nORDEN DEL DUEÑO:\n"${texto}"`;
  return interpretar(mensaje, texto);
}

/**
 * Igual que interpretarOrdenVoz, pero la orden llega como audio grabado:
 * Gemini la escucha, la transcribe y extrae las operaciones en un solo paso.
 */
export async function interpretarAudioVoz(
  audio: AudioIA,
  inventarioActual: ProductoInventario[],
): Promise<OrdenInterpretada> {
  const mensaje = `${bloqueInventario(inventarioActual)}\n\nORDEN DEL DUEÑO: está en el AUDIO adjunto.`;
  return interpretar(mensaje, "", audio);
}

function bloqueInventario(inventarioActual: ProductoInventario[]): string {
  const inventario = inventarioActual.slice(0, MAX_PRODUCTOS_EN_PROMPT).map((p) => ({
    id: p.id,
    nombre: p.nombre,
    precio_venta: p.precio_venta,
    stock: p.stock,
  }));
  return `INVENTARIO (JSON):\n${JSON.stringify(inventario)}`;
}

async function interpretar(mensaje: string, textoOriginal: string, audio?: AudioIA): Promise<OrdenInterpretada> {
  const { datos, proveedor } = await generarJSON({
    instrucciones: INSTRUCCIONES,
    mensaje,
    audio,
    schema: vozOrdenSchema,
    temperatura: 0.1,
  });

  return {
    transcripcion: textoOriginal || datos.transcripcion || "",
    operaciones: datos.operaciones.map(normalizarOperacion),
    respuestaHablada: datos.respuesta_hablada,
    proveedor,
  };
}

/**
 * Corrige los números que la IA a veces calcula mal:
 * - total = cantidad × precio_unitario (salvo que solo venga el total).
 * - abono: cantidad 1 y precio = total.
 */
export function normalizarOperacion(op: OperacionVoz): OperacionInterpretada {
  const cliente = op.cliente ? capitalizarNombre(op.cliente) : null;

  if (op.tipo === "abono") {
    const monto = redondearDinero(op.total && op.total > 0 ? op.total : op.precio_unitario * op.cantidad);
    return { ...op, concepto: "Abono", cantidad: 1, precio_unitario: monto, total: monto, cliente, producto_id: null };
  }

  let precioUnitario = op.precio_unitario;
  if (precioUnitario === 0 && op.total && op.total > 0) {
    precioUnitario = op.total / op.cantidad;
  }

  return {
    ...op,
    cliente,
    precio_unitario: redondearDinero(precioUnitario),
    total: redondearDinero(precioUnitario * op.cantidad),
  };
}
