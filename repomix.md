This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
- Pay special attention to the Repository Description. These contain important context and guidelines specific to this project.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: package-lock.json, assets/**, .expo/**, repomix.md
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# User Provided Header
CuadraIA - Integrantes: Mateo Coello y José Mogrovejo

# Directory Structure
````
src/
  app/
    (tabs)/
      _layout.tsx
      fiados.tsx
      index.tsx
      inventario.tsx
    _layout.tsx
    modo-mostrador.tsx
  features/
    caja/
      components/
        .gitkeep
        BotonModoMostrador.tsx
        colores.ts
        GridKpis.tsx
        HeaderNegocio.tsx
        ItemMovimiento.tsx
        TarjetaDiagnosticoIA.tsx
      hooks/
        .gitkeep
        useDiagnosticoIA.ts
        useKpisCaja.ts
        useMovimientosCaja.ts
      schemas/
        movimiento.schema.ts
      services/
        diagnostico.service.ts
        kpis.service.ts
        movimientos.service.ts
    fiados/
      components/
        .gitkeep
      hooks/
        .gitkeep
      schemas/
        fiado.schema.ts
      services/
        fiados.service.ts
    inventario/
      components/
        .gitkeep
      hooks/
        .gitkeep
      schemas/
        producto.schema.ts
      services/
        productos.service.ts
    voz-mostrador/
      components/
        .gitkeep
        BotonVozCentral.tsx
        EntradaOrden.tsx
        ResumenOrden.tsx
        temaMostrador.ts
      hooks/
        .gitkeep
        useGrabadoraVoz.ts
        useOrdenVoz.ts
        useReconocimientoVoz.ts
      schemas/
        ordenTexto.schema.ts
        tablasNegocio.schema.ts
        vozOrden.schema.ts
      services/
        .gitkeep
        ejecutarOrdenVoz.service.ts
        iaParser.service.ts
        inventarioNegocio.service.ts
        libretaFiados.service.ts
  shared/
    components/
      .gitkeep
    lib/
      ia.ts
      supabase.ts
      texto.ts
    types/
      index.ts
supabase/
  schema.sql
.env.example
.gitignore
AGENTS.md
app.json
LICENSE
package.json
README.md
tsconfig.json
````

# Files

## File: src/features/caja/components/.gitkeep
````

````

## File: src/features/caja/components/BotonModoMostrador.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text } from "react-native";

import { COLORES } from "./colores";

/** Botón flotante que abre el modo mostrador. */
export function BotonModoMostrador({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.boton, pressed && styles.presionado]}
      accessibilityRole="button"
      accessibilityLabel="Activar modo mostrador por voz"
    >
      <Ionicons name="mic" size={22} color="#fff" />
      <Text style={styles.texto}>Activar Modo Mostrador</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    position: "absolute",
    bottom: 16,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORES.primario,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  presionado: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  texto: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
````

## File: src/features/caja/components/colores.ts
````typescript
/** Paleta de la caja. Cada tipo de movimiento tiene un color fijo en toda la app. */
export const COLORES = {
  fondo: "#F6F7F9",
  tarjeta: "#FFFFFF",
  texto: "#111827",
  textoSuave: "#6B7280",
  borde: "#E5E7EB",
  primario: "#208AEF",
  venta: "#059669", // verde esmeralda
  ventaFondo: "#D1FAE5",
  gasto: "#DC2626", // rojo suave sobre fondo claro
  gastoFondo: "#FEE2E2",
  fiado: "#D97706", // ámbar
  fiadoFondo: "#FEF3C7",
  ganancia: "#2563EB",
  gananciaFondo: "#DBEAFE",
  ia: "#7C3AED",
  iaFondo: "#EDE9FE",
} as const;
````

## File: src/features/caja/components/GridKpis.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import type { KpisCaja } from "../services/kpis.service";
import { COLORES } from "./colores";

type NombreIcono = ComponentProps<typeof Ionicons>["name"];

type TarjetaKpiProps = {
  titulo: string;
  valor: number;
  detalle?: string;
  icono: NombreIcono;
  color: string;
  fondo: string;
};

function TarjetaKpi({ titulo, valor, detalle, icono, color, fondo }: TarjetaKpiProps) {
  return (
    <View style={styles.tarjeta}>
      <View style={[styles.icono, { backgroundColor: fondo }]}>
        <Ionicons name={icono} size={18} color={color} />
      </View>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={[styles.valor, { color }]} numberOfLines={1} adjustsFontSizeToFit>
        {formatearDinero(valor)}
      </Text>
      {detalle ? (
        <Text style={styles.detalle} numberOfLines={1}>
          {detalle}
        </Text>
      ) : null}
    </View>
  );
}

export function GridKpis({ kpis }: { kpis: KpisCaja }) {
  const gananciaPositiva = kpis.gananciaNeta >= 0;
  return (
    <View style={styles.grid}>
      <TarjetaKpi
        titulo="Ventas totales"
        valor={kpis.ventas}
        icono="trending-up"
        color={COLORES.venta}
        fondo={COLORES.ventaFondo}
        detalle={kpis.productoEstrella ? `⭐ ${kpis.productoEstrella.nombre}` : undefined}
      />
      <TarjetaKpi titulo="Gastos" valor={kpis.gastos} icono="trending-down" color={COLORES.gasto} fondo={COLORES.gastoFondo} />
      <TarjetaKpi
        titulo="Ganancia neta"
        valor={kpis.gananciaNeta}
        icono="wallet-outline"
        color={gananciaPositiva ? COLORES.ganancia : COLORES.gasto}
        fondo={gananciaPositiva ? COLORES.gananciaFondo : COLORES.gastoFondo}
        detalle="Ventas − gastos"
      />
      <TarjetaKpi
        titulo="Por cobrar"
        valor={kpis.porCobrar}
        icono="people-outline"
        color={COLORES.fiado}
        fondo={COLORES.fiadoFondo}
        detalle={`Fiado en el periodo: ${formatearDinero(kpis.fiadoEnPeriodo)}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12, marginBottom: 12 },
  tarjeta: {
    width: "48.5%",
    backgroundColor: COLORES.tarjeta,
    borderRadius: 16,
    padding: 14,
    gap: 4,
    borderWidth: 1,
    borderColor: COLORES.borde,
  },
  icono: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  titulo: { fontSize: 13, color: COLORES.textoSuave, fontWeight: "600" },
  valor: { fontSize: 24, fontWeight: "800" },
  detalle: { fontSize: 12, color: COLORES.textoSuave },
});
````

## File: src/features/caja/components/HeaderNegocio.tsx
````typescript
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ETIQUETAS_PERIODO, type Periodo } from "../services/kpis.service";
import { COLORES } from "./colores";

const PERIODOS: Periodo[] = ["hoy", "semana", "mes"];

function saludo(hora: number): string {
  if (hora < 12) return "Buenos días";
  if (hora < 19) return "Buenas tardes";
  return "Buenas noches";
}

type Props = {
  nombreNegocio: string;
  periodo: Periodo;
  onCambiarPeriodo: (periodo: Periodo) => void;
};

export function HeaderNegocio({ nombreNegocio, periodo, onCambiarPeriodo }: Props) {
  const ahora = new Date();
  const fecha = ahora.toLocaleDateString("es-EC", { weekday: "long", day: "numeric", month: "long" });

  return (
    <View style={styles.contenedor}>
      <Text style={styles.saludo}>{saludo(ahora.getHours())} 👋</Text>
      <Text style={styles.negocio}>{nombreNegocio}</Text>
      <Text style={styles.fecha}>{fecha}</Text>

      <View style={styles.filtros} accessibilityRole="tablist">
        {PERIODOS.map((p) => {
          const activo = p === periodo;
          return (
            <Pressable
              key={p}
              onPress={() => onCambiarPeriodo(p)}
              style={[styles.filtro, activo && styles.filtroActivo]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activo }}
            >
              <Text style={[styles.filtroTexto, activo && styles.filtroTextoActivo]}>{ETIQUETAS_PERIODO[p]}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 2, marginBottom: 16 },
  saludo: { fontSize: 15, color: COLORES.textoSuave },
  negocio: { fontSize: 26, fontWeight: "800", color: COLORES.texto },
  fecha: { fontSize: 14, color: COLORES.textoSuave, textTransform: "capitalize" },
  filtros: {
    flexDirection: "row",
    marginTop: 14,
    backgroundColor: COLORES.borde,
    borderRadius: 12,
    padding: 4,
  },
  filtro: { flex: 1, paddingVertical: 8, borderRadius: 9, alignItems: "center" },
  filtroActivo: { backgroundColor: COLORES.tarjeta },
  filtroTexto: { fontSize: 14, fontWeight: "600", color: COLORES.textoSuave },
  filtroTextoActivo: { color: COLORES.texto },
});
````

## File: src/features/caja/components/ItemMovimiento.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import { esAbono, type Movimiento } from "../schemas/movimiento.schema";
import { COLORES } from "./colores";

const ESTILO_TIPO = {
  venta: { etiqueta: "Venta", color: COLORES.venta, fondo: COLORES.ventaFondo, signo: "+" },
  abono: { etiqueta: "Abono", color: COLORES.venta, fondo: COLORES.ventaFondo, signo: "+" },
  gasto: { etiqueta: "Gasto", color: COLORES.gasto, fondo: COLORES.gastoFondo, signo: "−" },
  fiado: { etiqueta: "Fiado", color: COLORES.fiado, fondo: COLORES.fiadoFondo, signo: "" },
} as const;

function hora(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit" });
}

export function ItemMovimiento({ movimiento }: { movimiento: Movimiento }) {
  const estilo = ESTILO_TIPO[esAbono(movimiento) ? "abono" : movimiento.tipo];
  const porVoz = movimiento.origen === "voz";
  const detalle =
    movimiento.cantidad !== 1 ? `${movimiento.cantidad} × ${formatearDinero(movimiento.precio_unitario)}` : null;

  return (
    <View style={styles.fila}>
      <View style={styles.info}>
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: estilo.fondo }]}>
            <Text style={[styles.badgeTexto, { color: estilo.color }]}>{estilo.etiqueta}</Text>
          </View>
          <View style={styles.origen} accessibilityLabel={porVoz ? "Registrado por voz" : "Registrado a mano"}>
            <Ionicons name={porVoz ? "mic" : "create-outline"} size={12} color={COLORES.textoSuave} />
            <Text style={styles.origenTexto}>{porVoz ? "Voz" : "Manual"}</Text>
          </View>
          <Text style={styles.hora}>{hora(movimiento.creado_en)}</Text>
        </View>
        <Text style={styles.concepto} numberOfLines={1}>
          {movimiento.concepto}
        </Text>
        {detalle || movimiento.cliente ? (
          <Text style={styles.secundario} numberOfLines={1}>
            {[detalle, movimiento.cliente ? `👤 ${movimiento.cliente}` : null].filter(Boolean).join("  ·  ")}
          </Text>
        ) : null}
      </View>
      <Text style={[styles.monto, { color: estilo.color }]}>
        {estilo.signo}
        {formatearDinero(movimiento.total)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORES.tarjeta,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  info: { flex: 1, gap: 4 },
  badges: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeTexto: { fontSize: 12, fontWeight: "700" },
  origen: { flexDirection: "row", alignItems: "center", gap: 3 },
  origenTexto: { fontSize: 12, color: COLORES.textoSuave },
  hora: { fontSize: 12, color: COLORES.textoSuave, marginLeft: "auto" },
  concepto: { fontSize: 16, fontWeight: "600", color: COLORES.texto },
  secundario: { fontSize: 13, color: COLORES.textoSuave },
  monto: { fontSize: 17, fontWeight: "800" },
});
````

## File: src/features/caja/components/TarjetaDiagnosticoIA.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { COLORES } from "./colores";

type Props = {
  consejo: string | null;
  cargando: boolean;
  error: string | null;
  onAnalizar: () => void;
};

export function TarjetaDiagnosticoIA({ consejo, cargando, error, onAnalizar }: Props) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.encabezado}>
        <Ionicons name="sparkles" size={18} color={COLORES.ia} />
        <Text style={styles.titulo}>Diagnóstico rápido IA</Text>
      </View>

      {cargando ? (
        <View style={styles.fila}>
          <ActivityIndicator color={COLORES.ia} />
          <Text style={styles.texto}>Analizando tus movimientos…</Text>
        </View>
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : consejo ? (
        <Text style={styles.consejo}>{consejo}</Text>
      ) : (
        <Text style={styles.texto}>Toca "Analizar" y te doy un consejo según tus ventas y gastos.</Text>
      )}

      <Pressable
        style={({ pressed }) => [styles.boton, (pressed || cargando) && styles.botonPresionado]}
        onPress={onAnalizar}
        disabled={cargando}
        accessibilityRole="button"
      >
        <Text style={styles.botonTexto}>{consejo || error ? "Volver a analizar" : "Analizar"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: { backgroundColor: COLORES.iaFondo, borderRadius: 16, padding: 16, gap: 10, marginBottom: 12 },
  encabezado: { flexDirection: "row", alignItems: "center", gap: 6 },
  titulo: { fontSize: 15, fontWeight: "700", color: COLORES.ia },
  fila: { flexDirection: "row", alignItems: "center", gap: 8 },
  texto: { fontSize: 14, color: COLORES.textoSuave },
  consejo: { fontSize: 16, lineHeight: 22, color: COLORES.texto, fontWeight: "500" },
  error: { fontSize: 14, color: COLORES.gasto },
  boton: { alignSelf: "flex-start", backgroundColor: COLORES.ia, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  botonPresionado: { opacity: 0.7 },
  botonTexto: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
````

## File: src/features/caja/hooks/.gitkeep
````

````

## File: src/features/caja/hooks/useDiagnosticoIA.ts
````typescript
import { useCallback, useEffect, useState } from "react";

import { ErrorIA } from "@/shared/lib/ia";

import type { Movimiento } from "../schemas/movimiento.schema";
import { generarDiagnostico } from "../services/diagnostico.service";
import type { Periodo } from "../services/kpis.service";

/** Diagnóstico IA bajo demanda (botón), para no gastar cuota en cada recarga. */
export function useDiagnosticoIA(movimientos: Movimiento[], porCobrar: number, periodo: Periodo) {
  const [consejo, setConsejo] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Al cambiar de periodo, el consejo anterior ya no aplica.
  useEffect(() => {
    setConsejo(null);
    setError(null);
  }, [periodo]);

  const analizar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setConsejo(await generarDiagnostico(movimientos, porCobrar, periodo));
    } catch (e) {
      setError(e instanceof ErrorIA ? e.message : "No pude generar el diagnóstico. Inténtalo de nuevo.");
    } finally {
      setCargando(false);
    }
  }, [movimientos, porCobrar, periodo]);

  return { consejo, cargando, error, analizar };
}
````

## File: src/features/caja/hooks/useKpisCaja.ts
````typescript
import { useMemo } from "react";

import type { Movimiento } from "../schemas/movimiento.schema";
import { calcularKpis, type KpisCaja } from "../services/kpis.service";

export type { KpisCaja, Periodo } from "../services/kpis.service";
export { ETIQUETAS_PERIODO, inicioDePeriodo } from "../services/kpis.service";

/** KPIs recalculados solo cuando cambian los movimientos o la deuda. */
export function useKpisCaja(movimientos: Movimiento[], porCobrar: number): KpisCaja {
  return useMemo(() => calcularKpis(movimientos, porCobrar), [movimientos, porCobrar]);
}
````

## File: src/features/caja/hooks/useMovimientosCaja.ts
````typescript
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { totalPorCobrar } from "@/features/voz-mostrador/services/libretaFiados.service";

import type { Movimiento } from "../schemas/movimiento.schema";
import { listarMovimientos } from "../services/movimientos.service";
import { inicioDePeriodo, type Periodo } from "../services/kpis.service";

/**
 * Carga desde Supabase los movimientos del periodo y el total por cobrar.
 * Se recarga al cambiar de periodo y cada vez que la pantalla vuelve a verse
 * (por ejemplo, al regresar del modo mostrador).
 */
export function useMovimientosCaja(periodo: Periodo) {
  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);
  const [porCobrar, setPorCobrar] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [refrescando, setRefrescando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(
    async (modo: "inicial" | "refresco" = "inicial") => {
      if (modo === "refresco") setRefrescando(true);
      else setCargando(true);
      setError(null);
      try {
        const [lista, deuda] = await Promise.all([
          listarMovimientos({ desde: inicioDePeriodo(periodo) }),
          totalPorCobrar(),
        ]);
        setMovimientos(lista);
        setPorCobrar(deuda);
      } catch (e) {
        if (__DEV__) console.warn("[Caja] Error cargando movimientos", e);
        setError("No pude cargar los movimientos. Desliza hacia abajo para reintentar.");
      } finally {
        setCargando(false);
        setRefrescando(false);
      }
    },
    [periodo],
  );

  useFocusEffect(
    useCallback(() => {
      void cargar("inicial");
    }, [cargar]),
  );

  const refrescar = useCallback(() => cargar("refresco"), [cargar]);

  return { movimientos, porCobrar, cargando, refrescando, error, refrescar };
}
````

## File: src/features/caja/services/diagnostico.service.ts
````typescript
import { z } from "zod";

import { generarJSON } from "@/shared/lib/ia";

import { calcularKpis, ETIQUETAS_PERIODO, type Periodo } from "./kpis.service";
import { esAbono, type Movimiento } from "../schemas/movimiento.schema";

const diagnosticoSchema = z.object({
  consejo: z.string().trim().min(1).max(220),
});

const INSTRUCCIONES = `Eres un asesor financiero para dueños de tiendas de barrio en Ecuador.
Recibes el resumen de caja de un periodo y das UN consejo práctico de 1 o 2 líneas (máximo 200 caracteres).
Lenguaje sencillo, cálido y directo, sin tecnicismos ni markdown. Menciona datos concretos (producto estrella,
gastos, fiados) cuando ayuden. Ejemplo: "Tu producto estrella hoy es la empanada; cuida los gastos menores."
Devuelve SOLO este JSON: {"consejo": "..."}`;

/** Pide a la IA un consejo corto sobre los movimientos del periodo. */
export async function generarDiagnostico(
  movimientos: Movimiento[],
  porCobrar: number,
  periodo: Periodo,
): Promise<string> {
  if (movimientos.length === 0) {
    return "Todavía no hay movimientos en este periodo. Registra tu primera venta con el modo mostrador.";
  }

  const kpis = calcularKpis(movimientos, porCobrar);
  const gastosPorConcepto = new Map<string, number>();
  for (const m of movimientos) {
    if (m.tipo === "gasto") gastosPorConcepto.set(m.concepto, (gastosPorConcepto.get(m.concepto) ?? 0) + m.total);
  }

  const resumen = {
    periodo: ETIQUETAS_PERIODO[periodo],
    ventas: kpis.ventas,
    gastos: kpis.gastos,
    ganancia_neta: kpis.gananciaNeta,
    fiado_en_periodo: kpis.fiadoEnPeriodo,
    por_cobrar_total: kpis.porCobrar,
    producto_estrella: kpis.productoEstrella,
    numero_de_ventas: movimientos.filter((m) => m.tipo === "venta" && !esAbono(m)).length,
    principales_gastos: [...gastosPorConcepto.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([concepto, total]) => ({ concepto, total })),
  };

  const { datos } = await generarJSON({
    instrucciones: INSTRUCCIONES,
    mensaje: JSON.stringify(resumen),
    schema: diagnosticoSchema,
    temperatura: 0.5,
  });
  return datos.consejo;
}
````

## File: src/features/caja/services/kpis.service.ts
````typescript
/** Cálculos puros de la caja (sin React ni Supabase): se pueden probar y reutilizar. */
import { redondearDinero } from "@/shared/lib/texto";

import { esAbono, type Movimiento } from "../schemas/movimiento.schema";

export type Periodo = "hoy" | "semana" | "mes";

export const ETIQUETAS_PERIODO: Record<Periodo, string> = {
  hoy: "Hoy",
  semana: "Semana",
  mes: "Mes",
};

/** Inicio del periodo en hora local: hoy 00:00, lunes de esta semana, o día 1 del mes. */
export function inicioDePeriodo(periodo: Periodo, ahora: Date = new Date()): Date {
  const inicio = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  if (periodo === "semana") {
    const diasDesdeLunes = (inicio.getDay() + 6) % 7; // domingo = 6
    inicio.setDate(inicio.getDate() - diasDesdeLunes);
  } else if (periodo === "mes") {
    inicio.setDate(1);
  }
  return inicio;
}

export type KpisCaja = {
  /** Dinero que entró: ventas + abonos de fiados. */
  ventas: number;
  gastos: number;
  gananciaNeta: number;
  /** Lo que se fió dentro del periodo. */
  fiadoEnPeriodo: number;
  /** Deuda total pendiente de todos los clientes (de la libreta de fiados). */
  porCobrar: number;
  productoEstrella: { nombre: string; cantidad: number; total: number } | null;
};

export function calcularKpis(movimientos: Movimiento[], porCobrar: number): KpisCaja {
  let ventas = 0;
  let gastos = 0;
  let fiadoEnPeriodo = 0;
  const porProducto = new Map<string, { nombre: string; cantidad: number; total: number }>();

  for (const m of movimientos) {
    if (m.tipo === "venta") ventas += m.total;
    else if (m.tipo === "gasto") gastos += m.total;
    else fiadoEnPeriodo += m.total;

    if (m.tipo !== "gasto" && !esAbono(m)) {
      const clave = m.concepto.trim().toLowerCase();
      const actual = porProducto.get(clave) ?? { nombre: m.concepto, cantidad: 0, total: 0 };
      actual.cantidad += m.cantidad;
      actual.total += m.total;
      porProducto.set(clave, actual);
    }
  }

  let productoEstrella: KpisCaja["productoEstrella"] = null;
  for (const p of porProducto.values()) {
    if (!productoEstrella || p.total > productoEstrella.total) productoEstrella = p;
  }

  return {
    ventas: redondearDinero(ventas),
    gastos: redondearDinero(gastos),
    gananciaNeta: redondearDinero(ventas - gastos),
    fiadoEnPeriodo: redondearDinero(fiadoEnPeriodo),
    porCobrar: redondearDinero(porCobrar),
    productoEstrella: productoEstrella
      ? { ...productoEstrella, total: redondearDinero(productoEstrella.total) }
      : null,
  };
}
````

## File: src/features/fiados/components/.gitkeep
````

````

## File: src/features/fiados/hooks/.gitkeep
````

````

## File: src/features/inventario/components/.gitkeep
````

````

## File: src/features/inventario/hooks/.gitkeep
````

````

## File: src/features/voz-mostrador/components/.gitkeep
````

````

## File: src/features/voz-mostrador/components/BotonVozCentral.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, Easing, Platform, Pressable, StyleSheet, View } from "react-native";

import type { EstadoMostrador } from "../hooks/useOrdenVoz";
import { ESTADO_VISUAL } from "./temaMostrador";

const ICONOS: Record<EstadoMostrador, ComponentProps<typeof Ionicons>["name"]> = {
  listo: "mic",
  escuchando: "stop",
  procesando: "mic",
  confirmando: "add",
};

const TAMANO = 150;

type Props = {
  estado: EstadoMostrador;
  onPress: () => void;
};

/** Botón circular con ondas animadas que cambian según el estado. */
export function BotonVozCentral({ estado, onPress }: Props) {
  const onda = useRef(new Animated.Value(0)).current;
  const color = ESTADO_VISUAL[estado].color;
  const animado = estado === "escuchando" || estado === "procesando";

  useEffect(() => {
    if (!animado) {
      onda.stopAnimation();
      onda.setValue(0);
      return;
    }
    const bucle = Animated.loop(
      Animated.timing(onda, {
        toValue: 1,
        duration: estado === "escuchando" ? 1200 : 1800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: Platform.OS !== "web", // en web no existe el driver nativo
      }),
    );
    bucle.start();
    return () => bucle.stop();
  }, [animado, estado, onda]);

  const escala = onda.interpolate({ inputRange: [0, 1], outputRange: [1, 1.6] });
  const opacidad = onda.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] });

  return (
    <View style={styles.contenedor}>
      <Animated.View
        pointerEvents="none"
        style={[styles.onda, { backgroundColor: color, opacity: opacidad, transform: [{ scale: escala }] }]}
      />
      <Pressable
        onPress={onPress}
        disabled={estado === "procesando"}
        style={({ pressed }) => [styles.boton, { backgroundColor: color }, pressed && styles.presionado]}
        accessibilityRole="button"
        accessibilityLabel={ESTADO_VISUAL[estado].titulo}
      >
        {estado === "procesando" ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <Ionicons name={ICONOS[estado]} size={60} color="#fff" />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { width: TAMANO * 1.7, height: TAMANO * 1.7, alignItems: "center", justifyContent: "center" },
  onda: { position: "absolute", width: TAMANO, height: TAMANO, borderRadius: TAMANO / 2 },
  boton: {
    width: TAMANO,
    height: TAMANO,
    borderRadius: TAMANO / 2,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  presionado: { transform: [{ scale: 0.96 }] },
});
````

## File: src/features/voz-mostrador/components/EntradaOrden.tsx
````typescript
import { zodResolver } from "@hookform/resolvers/zod";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Controller, useForm } from "react-hook-form";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { ordenTextoSchema, type OrdenTexto } from "../schemas/ordenTexto.schema";
import { TEMA } from "./temaMostrador";

export const EJEMPLOS_ORDEN = [
  "Vendí 3 empanadas a $1.25 y fié 2 jugos a Carlos",
  "Vendí 2 colas y pagué 5 de aceite",
  "Carlos me abonó 4 dólares",
  "Le fié 1 pan y 1 leche a Doña Rosa",
];

type Props = {
  deshabilitado: boolean;
  onEnviar: (texto: string) => void;
};

/**
 * Plan B siempre visible: escribir la orden o tocar un ejemplo.
 * Funciona en Expo Go, sin micrófono y con ruido en el aula.
 */
export function EntradaOrden({ deshabilitado, onEnviar }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OrdenTexto>({
    resolver: zodResolver(ordenTextoSchema),
    defaultValues: { texto: "" },
  });

  const enviar = handleSubmit(({ texto }) => {
    onEnviar(texto);
    reset();
  });

  return (
    <View style={styles.contenedor}>
      <View style={styles.fila}>
        <Controller
          control={control}
          name="texto"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="O escribe la orden aquí…"
              placeholderTextColor={TEMA.textoSuave}
              editable={!deshabilitado}
              returnKeyType="send"
              onSubmitEditing={() => void enviar()}
              multiline={false}
            />
          )}
        />
        <Pressable
          style={({ pressed }) => [styles.enviar, (pressed || deshabilitado) && styles.atenuado]}
          onPress={() => void enviar()}
          disabled={deshabilitado}
          accessibilityRole="button"
          accessibilityLabel="Enviar orden escrita"
        >
          <Ionicons name="send" size={20} color="#fff" />
        </Pressable>
      </View>
      {errors.texto ? <Text style={styles.error}>{errors.texto.message}</Text> : null}

      <Text style={styles.etiqueta}>Ejemplos rápidos (1 toque)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ejemplos}>
        {EJEMPLOS_ORDEN.map((ejemplo) => (
          <Pressable
            key={ejemplo}
            style={({ pressed }) => [styles.chip, (pressed || deshabilitado) && styles.atenuado]}
            onPress={() => onEnviar(ejemplo)}
            disabled={deshabilitado}
            accessibilityRole="button"
          >
            <Text style={styles.chipTexto}>{ejemplo}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 8, width: "100%" },
  fila: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1,
    backgroundColor: TEMA.superficie,
    borderColor: TEMA.borde,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: TEMA.texto,
    fontSize: 16,
  },
  enviar: { width: 50, borderRadius: 14, backgroundColor: "#208AEF", alignItems: "center", justifyContent: "center" },
  atenuado: { opacity: 0.5 },
  error: { color: TEMA.error, fontSize: 13 },
  etiqueta: { color: TEMA.textoSuave, fontSize: 13, marginTop: 4 },
  ejemplos: { gap: 8, paddingRight: 8 },
  chip: {
    backgroundColor: TEMA.superficieAlta,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: TEMA.borde,
  },
  chipTexto: { color: TEMA.texto, fontSize: 14 },
});
````

## File: src/features/voz-mostrador/components/ResumenOrden.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import type { TipoOperacionVoz } from "../schemas/vozOrden.schema";
import type { OperacionEjecutada } from "../services/ejecutarOrdenVoz.service";
import { TEMA } from "./temaMostrador";

const SECCIONES: { tipo: TipoOperacionVoz; titulo: string; color: string }[] = [
  { tipo: "venta", titulo: "Ventas", color: TEMA.venta },
  { tipo: "fiado", titulo: "Fiados", color: TEMA.fiado },
  { tipo: "gasto", titulo: "Gastos", color: TEMA.gasto },
  { tipo: "abono", titulo: "Abonos", color: TEMA.abono },
];

type Props = {
  resultados: OperacionEjecutada[];
  deshaciendo: string | null;
  onDeshacer: (clave: string) => void;
};

/** Tarjetas de lo que se acaba de registrar, agrupadas por tipo, con opción de deshacer. */
export function ResumenOrden({ resultados, deshaciendo, onDeshacer }: Props) {
  return (
    <View style={styles.contenedor}>
      {SECCIONES.map(({ tipo, titulo, color }) => {
        const items = resultados.filter((r) => r.operacion.tipo === tipo);
        if (items.length === 0) return null;
        const total = items.filter((r) => r.estado === "registrada").reduce((t, r) => t + r.operacion.total, 0);

        return (
          <View key={tipo} style={[styles.seccion, { borderLeftColor: color }]}>
            <View style={styles.encabezado}>
              <Text style={[styles.titulo, { color }]}>{titulo}</Text>
              <Text style={[styles.totalSeccion, { color }]}>{formatearDinero(total)}</Text>
            </View>
            {items.map((r) => (
              <TarjetaOperacion
                key={r.clave}
                resultado={r}
                deshaciendo={deshaciendo === r.clave}
                onDeshacer={() => onDeshacer(r.clave)}
              />
            ))}
          </View>
        );
      })}
    </View>
  );
}

function TarjetaOperacion({
  resultado,
  deshaciendo,
  onDeshacer,
}: {
  resultado: OperacionEjecutada;
  deshaciendo: boolean;
  onDeshacer: () => void;
}) {
  const { operacion: op, estado } = resultado;
  const inactiva = estado !== "registrada";
  const descripcion =
    op.tipo === "abono" ? `Abono de ${op.cliente ?? ""}` : `${op.cantidad} × ${op.concepto}`;

  return (
    <View style={[styles.tarjeta, inactiva && styles.tarjetaInactiva]}>
      <View style={styles.fila}>
        <View style={styles.info}>
          <Text style={[styles.descripcion, estado === "deshecha" && styles.tachado]} numberOfLines={2}>
            {descripcion}
          </Text>
          <Text style={styles.secundario}>
            {op.tipo !== "abono" && op.cantidad !== 1 ? `${formatearDinero(op.precio_unitario)} c/u` : ""}
            {op.cliente && op.tipo !== "abono" ? `  👤 ${op.cliente}` : ""}
          </Text>
        </View>
        <Text style={[styles.monto, estado === "deshecha" && styles.tachado]}>{formatearDinero(op.total)}</Text>
      </View>

      {resultado.error ? (
        <View style={styles.aviso}>
          <Ionicons name="close-circle" size={16} color={TEMA.error} />
          <Text style={[styles.avisoTexto, { color: TEMA.error }]}>No se registró: {resultado.error}</Text>
        </View>
      ) : null}
      {estado === "registrada"
        ? resultado.avisos.map((aviso) => (
            <View key={aviso} style={styles.aviso}>
              <Ionicons name="information-circle" size={16} color={TEMA.fiado} />
              <Text style={styles.avisoTexto}>{aviso}</Text>
            </View>
          ))
        : null}

      {estado === "registrada" ? (
        <Pressable
          style={({ pressed }) => [styles.deshacer, pressed && styles.presionado]}
          onPress={onDeshacer}
          disabled={deshaciendo}
          accessibilityRole="button"
          accessibilityLabel={`Deshacer ${descripcion}`}
        >
          {deshaciendo ? (
            <ActivityIndicator size="small" color={TEMA.texto} />
          ) : (
            <>
              <Ionicons name="arrow-undo" size={14} color={TEMA.texto} />
              <Text style={styles.deshacerTexto}>Deshacer</Text>
            </>
          )}
        </Pressable>
      ) : estado === "deshecha" ? (
        <Text style={styles.deshecha}>Deshecho ✓</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { gap: 12, width: "100%" },
  seccion: { backgroundColor: TEMA.superficie, borderRadius: 16, padding: 14, gap: 10, borderLeftWidth: 4 },
  encabezado: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  titulo: { fontSize: 16, fontWeight: "800" },
  totalSeccion: { fontSize: 16, fontWeight: "800" },
  tarjeta: { backgroundColor: TEMA.superficieAlta, borderRadius: 12, padding: 12, gap: 6 },
  tarjetaInactiva: { opacity: 0.6 },
  fila: { flexDirection: "row", alignItems: "center", gap: 10 },
  info: { flex: 1, gap: 2 },
  descripcion: { color: TEMA.texto, fontSize: 16, fontWeight: "600" },
  secundario: { color: TEMA.textoSuave, fontSize: 13 },
  monto: { color: TEMA.texto, fontSize: 17, fontWeight: "800" },
  tachado: { textDecorationLine: "line-through" },
  aviso: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  avisoTexto: { flex: 1, color: TEMA.textoSuave, fontSize: 13 },
  deshacer: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: TEMA.borde,
    minWidth: 96,
    justifyContent: "center",
  },
  presionado: { opacity: 0.7 },
  deshacerTexto: { color: TEMA.texto, fontSize: 13, fontWeight: "600" },
  deshecha: { alignSelf: "flex-end", color: TEMA.textoSuave, fontSize: 13 },
});
````

## File: src/features/voz-mostrador/components/temaMostrador.ts
````typescript
import type { EstadoMostrador } from "../hooks/useOrdenVoz";

/** Tema oscuro de alto contraste del modo mostrador. */
export const TEMA = {
  fondo: "#0B0F14",
  superficie: "#151B23",
  superficieAlta: "#1F2733",
  borde: "#2A3441",
  texto: "#F9FAFB",
  textoSuave: "#9CA3AF",
  venta: "#34D399",
  gasto: "#F87171",
  fiado: "#FBBF24",
  abono: "#60A5FA",
  error: "#F87171",
} as const;

export const ESTADO_VISUAL: Record<EstadoMostrador, { color: string; titulo: string; ayuda: string }> = {
  listo: { color: "#208AEF", titulo: "Toca y di tu orden", ayuda: "“Cuadra, vendí 3 empanadas a 1.25”" },
  escuchando: { color: "#10B981", titulo: "Te escucho…", ayuda: "Toca otra vez cuando termines" },
  procesando: { color: "#F59E0B", titulo: "Anotando…", ayuda: "Interpretando y guardando tu orden" },
  confirmando: { color: "#22C55E", titulo: "¡Listo!", ayuda: "Revisa lo registrado o toca para otra orden" },
};
````

## File: src/features/voz-mostrador/hooks/.gitkeep
````

````

## File: src/features/voz-mostrador/hooks/useGrabadoraVoz.ts
````typescript
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { File } from "expo-file-system";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

import type { AudioIA } from "@/shared/lib/ia";

/**
 * Voz que funciona en Expo Go: graba la orden con `expo-audio` (incluido en Expo Go)
 * y entrega el audio en base64 para que Gemini lo escuche y lo interprete.
 *
 * Toca para empezar a grabar, toca otra vez para terminar (máximo 30 s).
 * HIGH_QUALITY graba .m4a en Android/iOS y webm en el navegador: Gemini acepta ambos.
 */

const DURACION_MINIMA_MS = 700;
const DURACION_MAXIMA_MS = 30_000;

const DISPONIBLE = Platform.OS !== "web" || typeof (globalThis as { MediaRecorder?: unknown }).MediaRecorder !== "undefined";

export function useGrabadoraVoz(opciones: { alTerminar: (audio: AudioIA) => void }) {
  const grabadora = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const estadoGrabadora = useAudioRecorderState(grabadora, 250);
  const [escuchando, setEscuchando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const alTerminarRef = useRef(opciones.alTerminar);
  useEffect(() => {
    alTerminarRef.current = opciones.alTerminar;
  }, [opciones.alTerminar]);

  const grabandoRef = useRef(false);
  const inicioRef = useRef(0);
  const limiteRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const terminar = useCallback(async () => {
    if (!grabandoRef.current) return;
    grabandoRef.current = false;
    if (limiteRef.current) clearTimeout(limiteRef.current);
    setEscuchando(false);

    try {
      await grabadora.stop();
      // Devuelve el audio al altavoz para que se escuche la respuesta de Cuadra.
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => undefined);

      if (Date.now() - inicioRef.current < DURACION_MINIMA_MS) {
        setError("Fue muy corto: toca, di tu orden y toca otra vez para terminar.");
        return;
      }
      const uri = grabadora.uri;
      if (!uri) throw new Error("La grabación no tiene archivo");
      const audio = await leerAudio(uri);
      if (__DEV__) {
        console.log(`[Voz] Grabación lista: ${audio.mimeType}, ${Math.round((audio.base64.length * 3) / 4 / 1024)} KB, ${uri}`);
      }
      alTerminarRef.current(audio);
    } catch (e) {
      if (__DEV__) console.warn("[Voz] Error al terminar la grabación", e);
      const vacia = e instanceof Error && e.message.startsWith("Grabación vacía");
      setError(
        (vacia
          ? "No se grabó sonido. Revisa que el micrófono no esté tapado y que Expo Go tenga permiso de micrófono."
          : "No pude guardar la grabación. Inténtalo otra vez o escribe la orden.") +
          (__DEV__ && e instanceof Error ? `\n\n[detalle] ${e.message}` : ""),
      );
    }
  }, [grabadora]);

  const iniciar = useCallback(async () => {
    setError(null);
    if (!DISPONIBLE) {
      setError("Este navegador no puede grabar audio. Escribe la orden o usa un ejemplo.");
      return;
    }
    try {
      const permiso = await requestRecordingPermissionsAsync();
      if (!permiso.granted) {
        setError("Necesito permiso para usar el micrófono. Actívalo en los ajustes del teléfono.");
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await grabadora.prepareToRecordAsync();
      grabadora.record();

      grabandoRef.current = true;
      inicioRef.current = Date.now();
      setEscuchando(true);
      limiteRef.current = setTimeout(() => void terminar(), DURACION_MAXIMA_MS);
    } catch (e) {
      if (__DEV__) console.warn("[Voz] Error al iniciar la grabación", e);
      setError("No pude abrir el micrófono. Escribe la orden o usa un ejemplo.");
    }
  }, [grabadora, terminar]);

  const detener = useCallback(() => {
    void terminar();
  }, [terminar]);

  // Si se sale de la pantalla grabando, se descarta la grabación.
  useEffect(
    () => () => {
      if (limiteRef.current) clearTimeout(limiteRef.current);
      if (grabandoRef.current) {
        grabandoRef.current = false;
        grabadora.stop().catch(() => undefined);
      }
    },
    [grabadora],
  );

  const segundos = Math.floor((estadoGrabadora.durationMillis ?? 0) / 1000);

  return {
    disponible: DISPONIBLE,
    motor: "grabacion" as const,
    escuchando,
    parcial: escuchando ? `Grabando… ${segundos} s (toca para terminar)` : "",
    error,
    iniciar,
    detener,
  };
}

/** Menos de ~1 KB no alcanza ni para medio segundo de audio: la grabación salió vacía. */
const BYTES_MINIMOS = 1_000;

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms));

/** Lee el archivo grabado y lo convierte a base64 con su tipo MIME para Gemini. */
async function leerAudio(uri: string): Promise<AudioIA> {
  if (Platform.OS === "web") return leerAudioWeb(uri);

  // En Android/iOS se lee con expo-file-system (fetch + FileReader puede dar datos dañados).
  // Al detener, el grabador puede tardar unos milisegundos en cerrar el archivo: se espera
  // a que exista y su tamaño deje de crecer.
  const archivo = new File(uri);
  let tamanoAnterior = -1;
  for (let intento = 0; intento < 15; intento++) {
    const tamano = archivo.exists ? archivo.size : 0;
    if (tamano >= BYTES_MINIMOS && tamano === tamanoAnterior) break;
    tamanoAnterior = tamano;
    await esperar(100);
  }
  if (!archivo.exists || archivo.size < BYTES_MINIMOS) {
    throw new Error(`Grabación vacía (${archivo.exists ? archivo.size : 0} bytes)`);
  }
  const base64 = await archivo.base64();
  return { base64, mimeType: tipoMime(uri, "") };
}

/** En el navegador la grabación es un blob: se lee con FileReader. */
async function leerAudioWeb(uri: string): Promise<AudioIA> {
  const blob = await (await fetch(uri)).blob();
  if (blob.size < BYTES_MINIMOS) throw new Error(`Grabación vacía (${blob.size} bytes)`);
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(String(lector.result));
    lector.onerror = () => reject(lector.error ?? new Error("No se pudo leer el audio"));
    lector.readAsDataURL(blob);
  });
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  if (!base64) throw new Error("Audio vacío");
  return { base64, mimeType: tipoMime(uri, blob.type) };
}

/**
 * Gemini acepta audio/m4a y audio/webm, pero no audio/mp4: por eso en el teléfono
 * se decide por la extensión del archivo y no por el tipo que reporta el blob.
 */
function tipoMime(uri: string, tipoBlob: string): string {
  const extension = uri.split("?")[0].split(".").pop()?.toLowerCase();
  if (extension === "m4a" || extension === "mp4" || extension === "aac") return "audio/m4a";
  if (extension === "wav") return "audio/wav";
  if (extension === "webm") return "audio/webm";
  if (extension === "ogg") return "audio/ogg";
  const base = tipoBlob.split(";")[0].trim();
  if (base === "audio/mp4") return "audio/m4a";
  return base || "audio/webm"; // en web la uri es blob: sin extensión
}
````

## File: src/features/voz-mostrador/hooks/useReconocimientoVoz.ts
````typescript
import { requireOptionalNativeModule } from "expo";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

/**
 * Reconocimiento de voz híbrido, a prueba de Expo Go:
 *
 * - "nativo": si la app es un development build con `expo-speech-recognition`
 *   instalado, se usa su módulo nativo (se detecta sin importar el paquete,
 *   así que Expo Go no se rompe si no está).
 * - "web": en el navegador usa la Web Speech API (Chrome/Edge).
 * - "no-disponible": Expo Go u otros casos → la pantalla usa el campo de texto.
 *
 * Para activar el modo nativo:
 *   npx expo install expo-speech-recognition
 *   (agregar "expo-speech-recognition" a plugins en app.json y crear un development build)
 */

type MotorVoz = "nativo" | "web" | "no-disponible";

type EventoResultado = { isFinal: boolean; results: { transcript: string }[] };
type EventoError = { error: string; message?: string };
type Suscripcion = { remove(): void };

type ModuloVozNativo = {
  requestPermissionsAsync(): Promise<{ granted: boolean }>;
  start(opciones: { lang: string; interimResults: boolean; continuous: boolean }): void;
  stop(): void;
  abort(): void;
  addListener(evento: "result", cb: (e: EventoResultado) => void): Suscripcion;
  addListener(evento: "error", cb: (e: EventoError) => void): Suscripcion;
  addListener(evento: "end", cb: () => void): Suscripcion;
};

// Mínimo de la Web Speech API que se usa (no viene en los tipos de React Native).
type ReconocedorWeb = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type ConstructorReconocedorWeb = new () => ReconocedorWeb;

const moduloNativo =
  Platform.OS === "web" ? null : requireOptionalNativeModule<ModuloVozNativo>("ExpoSpeechRecognition");

function obtenerReconocedorWeb(): ConstructorReconocedorWeb | null {
  if (Platform.OS !== "web") return null;
  const global = globalThis as unknown as {
    SpeechRecognition?: ConstructorReconocedorWeb;
    webkitSpeechRecognition?: ConstructorReconocedorWeb;
  };
  return global.SpeechRecognition ?? global.webkitSpeechRecognition ?? null;
}

const MOTOR: MotorVoz = moduloNativo ? "nativo" : obtenerReconocedorWeb() ? "web" : "no-disponible";

const IDIOMA = "es-EC";

const MENSAJES_ERROR: Record<string, string> = {
  "not-allowed": "Necesito permiso para usar el micrófono.",
  "no-speech": "No escuché nada. Acércate al micrófono e inténtalo otra vez.",
  "audio-capture": "No encontré un micrófono disponible.",
  network: "El reconocimiento de voz necesita internet.",
};

export function useReconocimientoVoz(opciones: { alTerminar: (texto: string) => void }) {
  const [escuchando, setEscuchando] = useState(false);
  const [parcial, setParcial] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Ref para llamar siempre al callback más reciente sin re-suscribir eventos.
  const alTerminarRef = useRef(opciones.alTerminar);
  useEffect(() => {
    alTerminarRef.current = opciones.alTerminar;
  }, [opciones.alTerminar]);
  const textoFinalRef = useRef("");
  const reconocedorWebRef = useRef<ReconocedorWeb | null>(null);

  const terminar = useCallback(() => {
    setEscuchando(false);
    const texto = textoFinalRef.current.trim();
    textoFinalRef.current = "";
    setParcial("");
    if (texto) alTerminarRef.current(texto);
  }, []);

  const manejarError = useCallback((codigo: string) => {
    if (codigo === "aborted") return;
    setError(MENSAJES_ERROR[codigo] ?? "No pude escucharte. Usa el campo de texto.");
    textoFinalRef.current = "";
    setEscuchando(false);
    setParcial("");
  }, []);

  // Eventos del módulo nativo
  useEffect(() => {
    if (!moduloNativo) return;
    const subs = [
      moduloNativo.addListener("result", (e) => {
        const texto = e.results[0]?.transcript ?? "";
        setParcial(texto);
        if (e.isFinal) textoFinalRef.current = texto;
      }),
      moduloNativo.addListener("error", (e) => manejarError(e.error)),
      moduloNativo.addListener("end", terminar),
    ];
    return () => subs.forEach((s) => s.remove());
  }, [manejarError, terminar]);

  const iniciar = useCallback(async () => {
    setError(null);
    setParcial("");
    textoFinalRef.current = "";

    if (moduloNativo) {
      const permiso = await moduloNativo.requestPermissionsAsync();
      if (!permiso.granted) {
        manejarError("not-allowed");
        return;
      }
      moduloNativo.start({ lang: IDIOMA, interimResults: true, continuous: false });
      setEscuchando(true);
      return;
    }

    const Reconocedor = obtenerReconocedorWeb();
    if (Reconocedor) {
      const reconocedor = new Reconocedor();
      reconocedor.lang = IDIOMA;
      reconocedor.interimResults = true;
      reconocedor.continuous = false;
      reconocedor.onresult = (e) => {
        const ultimo = e.results[e.results.length - 1];
        const texto = ultimo?.[0]?.transcript ?? "";
        setParcial(texto);
        if (ultimo?.isFinal) textoFinalRef.current = texto;
      };
      reconocedor.onerror = (e) => manejarError(e.error);
      reconocedor.onend = terminar;
      reconocedorWebRef.current = reconocedor;
      reconocedor.start();
      setEscuchando(true);
      return;
    }

    setError("El micrófono no está disponible aquí. Escribe la orden o usa un ejemplo.");
  }, [manejarError, terminar]);

  /** Deja de escuchar y procesa lo que se alcanzó a decir. */
  const detener = useCallback(() => {
    if (moduloNativo) moduloNativo.stop();
    else reconocedorWebRef.current?.stop();
  }, []);

  // Si se sale de la pantalla escuchando, se cancela.
  useEffect(
    () => () => {
      if (moduloNativo) moduloNativo.abort();
      else reconocedorWebRef.current?.abort();
    },
    [],
  );

  return {
    disponible: MOTOR !== "no-disponible",
    motor: MOTOR,
    escuchando,
    parcial,
    error,
    iniciar,
    detener,
  };
}
````

## File: src/features/voz-mostrador/schemas/ordenTexto.schema.ts
````typescript
import { z } from "zod";

/** Formulario de texto del modo mostrador (React Hook Form + zodResolver). */
export const ordenTextoSchema = z.object({
  texto: z.string().trim().min(3, "Escribe una orden, por ejemplo: vendí 2 colas a 0.75").max(500),
});

export type OrdenTexto = z.infer<typeof ordenTextoSchema>;
````

## File: src/features/voz-mostrador/schemas/tablasNegocio.schema.ts
````typescript
import { z } from "zod";

/**
 * Schemas de las tablas `productos` y `fiados` TAL COMO ESTÁN EN SUPABASE.
 *
 * Son un adaptador temporal: los schemas de features/inventario y features/fiados
 * (Integrante 2) todavía no coinciden con la base. Cuando se alineen, borra este
 * archivo y los adaptadores de services/ e importa los de esos features.
 */

/** Fila de `productos`. */
export const productoInventarioSchema = z.object({
  id: z.uuid(),
  nombre: z.string(),
  precio_venta: z.coerce.number(),
  costo: z.coerce.number(),
  stock: z.coerce.number().int(),
  stock_minimo: z.coerce.number().int(),
  actualizado_en: z.iso.datetime({ offset: true }),
});

export const estadoFiadoLibretaSchema = z.enum(["pendiente", "pagado"]);

/** Fila de `fiados`. */
export const fiadoLibretaSchema = z.object({
  id: z.uuid(),
  cliente: z.string(),
  concepto: z.string(),
  monto_pendiente: z.coerce.number(),
  estado: estadoFiadoLibretaSchema,
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos para anotar un fiado nuevo en la libreta. */
export const nuevoFiadoLibretaSchema = z.object({
  cliente: z.string().trim().min(1, "El fiado necesita cliente").max(100),
  concepto: z.string().trim().min(1).max(200),
  monto_pendiente: z.number().positive("El monto del fiado debe ser mayor a 0"),
});

export type ProductoInventario = z.infer<typeof productoInventarioSchema>;
export type EstadoFiadoLibreta = z.infer<typeof estadoFiadoLibretaSchema>;
export type FiadoLibreta = z.infer<typeof fiadoLibretaSchema>;
export type NuevoFiadoLibreta = z.input<typeof nuevoFiadoLibretaSchema>;
````

## File: src/features/voz-mostrador/services/.gitkeep
````

````

## File: src/features/voz-mostrador/services/ejecutarOrdenVoz.service.ts
````typescript
import { crearMovimiento, eliminarMovimiento } from "@/features/caja/services/movimientos.service";
import { PREFIJO_ABONO, type Movimiento } from "@/features/caja/schemas/movimiento.schema";
import { formatearDinero } from "@/shared/lib/texto";

import type { ProductoInventario } from "../schemas/tablasNegocio.schema";
import type { OperacionInterpretada } from "./iaParser.service";
import { ajustarStock, buscarProducto, type CambioStock } from "./inventarioNegocio.service";
import {
  aplicarAbono,
  crearFiadoLibreta,
  eliminarFiadoLibreta,
  revertirAbono,
  type CambioFiado,
} from "./libretaFiados.service";

export type EstadoOperacion = "registrada" | "fallida" | "deshecha";

/** Resultado de una operación, con todo lo necesario para mostrarla y deshacerla. */
export type OperacionEjecutada = {
  clave: string;
  operacion: OperacionInterpretada;
  estado: EstadoOperacion;
  /** Motivo si falló. */
  error?: string;
  /** Algo que se registró pero con un detalle a revisar (p. ej. no se encontró el producto). */
  avisos: string[];
  movimiento?: Movimiento;
  stock?: CambioStock;
  fiadoCreadoId?: string;
  abonos?: CambioFiado[];
};

/**
 * Registra en Supabase cada operación interpretada:
 * 1. Guarda el movimiento con origen 'voz'.
 * 2. Venta o fiado de un producto del inventario → descuenta stock (sin bajar de 0).
 * 3. Fiado → crea la deuda en la libreta `fiados`.
 * 4. Abono → descuenta la deuda del cliente y guarda el ingreso como venta "Abono de …".
 * Cada operación se procesa por separado: si una falla, las demás siguen.
 */
export async function ejecutarOrdenVoz(
  operaciones: OperacionInterpretada[],
  inventario: ProductoInventario[],
): Promise<OperacionEjecutada[]> {
  const resultados: OperacionEjecutada[] = [];
  for (const [indice, operacion] of operaciones.entries()) {
    const base: OperacionEjecutada = {
      clave: `${Date.now()}-${indice}`,
      operacion,
      estado: "registrada",
      avisos: [],
    };
    try {
      resultados.push(
        operacion.tipo === "abono"
          ? await ejecutarAbono(base)
          : await ejecutarVentaGastoFiado(base, inventario),
      );
    } catch (error) {
      resultados.push({ ...base, estado: "fallida", error: mensajeAmigable(error) });
    }
  }
  return resultados;
}

async function ejecutarVentaGastoFiado(
  resultado: OperacionEjecutada,
  inventario: ProductoInventario[],
): Promise<OperacionEjecutada> {
  const op = resultado.operacion;
  if (op.tipo === "abono") throw new Error("Operación inesperada");
  if (op.total <= 0) throw new Error(`Falta el precio de ${op.concepto}`);

  const producto = op.tipo === "gasto" ? undefined : buscarProducto(op.concepto, inventario, op.producto_id);

  // 1. Movimiento
  const movimiento = await crearMovimiento({
    tipo: op.tipo,
    concepto: producto?.nombre ?? op.concepto,
    cantidad: op.cantidad,
    precio_unitario: op.precio_unitario,
    total: op.total,
    cliente: op.cliente ?? null,
    origen: "voz",
  });
  resultado.movimiento = movimiento;

  // 2. Stock (venta o fiado de mercadería)
  if (op.tipo !== "gasto") {
    if (producto) {
      try {
        resultado.stock = await ajustarStock(producto.id, -op.cantidad);
        if (resultado.stock.nuevo === 0) resultado.avisos.push(`${producto.nombre} se quedó sin stock`);
      } catch {
        resultado.avisos.push(`No pude descontar el stock de ${producto.nombre}`);
      }
    } else {
      resultado.avisos.push(`"${op.concepto}" no está en el inventario: no se descontó stock`);
    }
  }

  // 3. Libreta de fiados
  if (op.tipo === "fiado") {
    try {
      const fiado = await crearFiadoLibreta({
        cliente: op.cliente ?? "",
        concepto: `${op.cantidad} × ${producto?.nombre ?? op.concepto}`,
        monto_pendiente: op.total,
      });
      resultado.fiadoCreadoId = fiado.id;
    } catch (error) {
      // Sin la deuda anotada el fiado queda incompleto: se deshace todo lo anterior.
      await deshacerEfectos(resultado).catch(() => undefined);
      throw error;
    }
  }

  return resultado;
}

async function ejecutarAbono(resultado: OperacionEjecutada): Promise<OperacionEjecutada> {
  const op = resultado.operacion;
  const cliente = op.cliente ?? "";
  if (op.total <= 0) throw new Error(`Falta el monto del abono de ${cliente}`);

  // 1. Primero la libreta: si el cliente no debe nada, no se registra dinero fantasma.
  const abono = await aplicarAbono(cliente, op.total);
  resultado.abonos = abono.cambios;

  // 2. Ingreso en caja por lo que realmente se aplicó a la deuda.
  try {
    resultado.movimiento = await crearMovimiento({
      tipo: "venta",
      concepto: `${PREFIJO_ABONO}${cliente}`,
      cantidad: 1,
      precio_unitario: abono.aplicado,
      total: abono.aplicado,
      cliente,
      origen: "voz",
    });
  } catch (error) {
    await revertirAbono(abono.cambios).catch(() => undefined);
    throw error;
  }

  if (abono.sobrante > 0) {
    resultado.avisos.push(`${cliente} solo debía ${formatearDinero(abono.aplicado)}; sobran ${formatearDinero(abono.sobrante)}`);
  }
  resultado.avisos.push(
    abono.deudaRestante > 0
      ? `A ${cliente} le quedan ${formatearDinero(abono.deudaRestante)} por pagar`
      : `${cliente} quedó al día`,
  );
  return resultado;
}

/** Revierte una operación registrada: movimiento, stock, fiado creado y abonos. */
export async function deshacerOperacion(resultado: OperacionEjecutada): Promise<OperacionEjecutada> {
  if (resultado.estado !== "registrada") return resultado;
  await deshacerEfectos(resultado);
  return { ...resultado, estado: "deshecha" };
}

async function deshacerEfectos(resultado: OperacionEjecutada): Promise<void> {
  if (resultado.fiadoCreadoId) await eliminarFiadoLibreta(resultado.fiadoCreadoId);
  if (resultado.abonos?.length) await revertirAbono(resultado.abonos);
  if (resultado.stock) {
    // Devuelve solo lo que se descontó, por si el stock cambió después.
    const descontado = resultado.stock.anterior - resultado.stock.nuevo;
    if (descontado > 0) await ajustarStock(resultado.stock.productoId, descontado);
  }
  if (resultado.movimiento) await eliminarMovimiento(resultado.movimiento.id);
}

/** Texto para leer en voz alta cuando alguna operación falló (la IA no sabe de esos errores). */
export function resumenHablado(resultados: OperacionEjecutada[], respuestaIA: string): string {
  const fallidas = resultados.filter((r) => r.estado === "fallida");
  if (fallidas.length === 0) return respuestaIA;

  const registradas = resultados.length - fallidas.length;
  const problemas = fallidas.map((r) => r.error).join(". ");
  return registradas > 0
    ? `Registré ${registradas} de ${resultados.length} operaciones. No pude con el resto: ${problemas}.`
    : `No pude registrar la orden: ${problemas}.`;
}

function mensajeAmigable(error: unknown): string {
  if (error instanceof Error && error.message) {
    if (/network|fetch|failed to fetch/i.test(error.message)) return "sin conexión con la base de datos";
    return error.message;
  }
  // Errores de Supabase (PostgrestError) son objetos con `message`.
  if (typeof error === "object" && error && "message" in error && typeof error.message === "string") {
    return error.message;
  }
  return "error desconocido";
}
````

## File: src/features/voz-mostrador/services/inventarioNegocio.service.ts
````typescript
/**
 * Adaptador temporal de la tabla `productos` para el modo mostrador.
 * Ver nota en ../schemas/tablasNegocio.schema.ts.
 */
import { supabase } from "@/shared/lib/supabase";
import { singularizar } from "@/shared/lib/texto";

import { productoInventarioSchema, type ProductoInventario } from "../schemas/tablasNegocio.schema";

const TABLA = "productos";

export async function listarInventario(): Promise<ProductoInventario[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("nombre");
  if (error) throw error;
  return productoInventarioSchema.array().parse(data);
}

export type CambioStock = {
  productoId: string;
  nombre: string;
  anterior: number;
  nuevo: number;
};

/**
 * Suma `delta` al stock (negativo para descontar) sin bajar de 0.
 * Lee el valor actual justo antes de escribir para no pisar cambios recientes.
 */
export async function ajustarStock(productoId: string, delta: number): Promise<CambioStock> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", productoId).single();
  if (error) throw error;
  const producto = productoInventarioSchema.parse(data);

  const nuevo = Math.max(0, Math.round(producto.stock + delta));
  const { error: errorUpdate } = await supabase
    .from(TABLA)
    .update({ stock: nuevo, actualizado_en: new Date().toISOString() })
    .eq("id", productoId);
  if (errorUpdate) throw errorUpdate;

  return { productoId, nombre: producto.nombre, anterior: producto.stock, nuevo };
}

/**
 * Busca el producto al que se refiere una operación de voz.
 * 1) Por el id que devolvió la IA, si existe en el inventario.
 * 2) Por nombre: igual en singular, o todas las palabras de uno están en el otro ("cola" ↔ "cola 500 ml").
 */
export function buscarProducto(
  concepto: string,
  inventario: ProductoInventario[],
  productoId?: string | null,
): ProductoInventario | undefined {
  if (productoId) {
    const porId = inventario.find((p) => p.id === productoId);
    if (porId) return porId;
  }

  const buscado = singularizar(concepto);
  if (!buscado) return undefined;

  const exacto = inventario.find((p) => singularizar(p.nombre) === buscado);
  if (exacto) return exacto;

  // Coincidencia por palabras completas ("empanada" ↔ "empanada de queso"),
  // así "pan" no coincide con "empanada".
  const palabrasBuscadas = buscado.split(" ");
  const parciales = inventario.filter((p) => {
    const palabrasNombre = singularizar(p.nombre).split(" ");
    const contiene = (a: string[], b: string[]) => b.every((palabra) => a.includes(palabra));
    return contiene(palabrasNombre, palabrasBuscadas) || contiene(palabrasBuscadas, palabrasNombre);
  });
  // Solo se acepta una coincidencia parcial si no es ambigua.
  return parciales.length === 1 ? parciales[0] : undefined;
}
````

## File: src/features/voz-mostrador/services/libretaFiados.service.ts
````typescript
/**
 * Adaptador temporal de la tabla `fiados` (libreta de cuentas por cobrar).
 * Ver nota en ../schemas/tablasNegocio.schema.ts.
 */
import { supabase } from "@/shared/lib/supabase";
import { normalizarTexto, redondearDinero } from "@/shared/lib/texto";

import {
  fiadoLibretaSchema,
  nuevoFiadoLibretaSchema,
  type EstadoFiadoLibreta,
  type FiadoLibreta,
  type NuevoFiadoLibreta,
} from "../schemas/tablasNegocio.schema";

const TABLA = "fiados";

export async function listarFiadosPendientes(): Promise<FiadoLibreta[]> {
  const { data, error } = await supabase
    .from(TABLA)
    .select("*")
    .eq("estado", "pendiente")
    .order("creado_en", { ascending: true });
  if (error) throw error;
  return fiadoLibretaSchema.array().parse(data);
}

/** Suma de todo lo que los clientes deben ahora mismo. */
export async function totalPorCobrar(): Promise<number> {
  const pendientes = await listarFiadosPendientes();
  return redondearDinero(pendientes.reduce((total, f) => total + f.monto_pendiente, 0));
}

export async function crearFiadoLibreta(input: NuevoFiadoLibreta): Promise<FiadoLibreta> {
  const payload = nuevoFiadoLibretaSchema.parse(input);
  const { data, error } = await supabase
    .from(TABLA)
    .insert({ ...payload, estado: "pendiente" })
    .select()
    .single();
  if (error) throw error;
  return fiadoLibretaSchema.parse(data);
}

export async function eliminarFiadoLibreta(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}

/** Estado previo de un fiado tocado por un abono, para poder deshacerlo. */
export type CambioFiado = {
  fiadoId: string;
  montoAnterior: number;
  estadoAnterior: EstadoFiadoLibreta;
};

export type ResultadoAbono = {
  aplicado: number;
  sobrante: number;
  deudaRestante: number;
  cambios: CambioFiado[];
};

/**
 * Descuenta un abono de las deudas pendientes del cliente, empezando por la más antigua.
 * Lanza un error si el cliente no tiene deudas pendientes.
 */
export async function aplicarAbono(cliente: string, monto: number): Promise<ResultadoAbono> {
  const nombre = normalizarTexto(cliente);
  const deudas = (await listarFiadosPendientes()).filter((f) => normalizarTexto(f.cliente) === nombre);
  if (deudas.length === 0) {
    throw new Error(`${cliente} no tiene fiados pendientes`);
  }

  let restante = redondearDinero(monto);
  const cambios: CambioFiado[] = [];

  for (const deuda of deudas) {
    if (restante <= 0) break;
    const descuento = Math.min(restante, deuda.monto_pendiente);
    const nuevoMonto = redondearDinero(deuda.monto_pendiente - descuento);
    const nuevoEstado: EstadoFiadoLibreta = nuevoMonto === 0 ? "pagado" : "pendiente";

    const { error } = await supabase
      .from(TABLA)
      .update({ monto_pendiente: nuevoMonto, estado: nuevoEstado })
      .eq("id", deuda.id);
    if (error) {
      await revertirAbono(cambios); // deja la libreta como estaba
      throw error;
    }

    cambios.push({ fiadoId: deuda.id, montoAnterior: deuda.monto_pendiente, estadoAnterior: deuda.estado });
    restante = redondearDinero(restante - descuento);
  }

  const deudaTotal = deudas.reduce((t, d) => t + d.monto_pendiente, 0);
  const aplicado = redondearDinero(monto - restante);
  return {
    aplicado,
    sobrante: restante,
    deudaRestante: redondearDinero(deudaTotal - aplicado),
    cambios,
  };
}

/** Devuelve los fiados a como estaban antes del abono. */
export async function revertirAbono(cambios: CambioFiado[]): Promise<void> {
  for (const cambio of cambios) {
    const { error } = await supabase
      .from(TABLA)
      .update({ monto_pendiente: cambio.montoAnterior, estado: cambio.estadoAnterior })
      .eq("id", cambio.fiadoId);
    if (error) throw error;
  }
}
````

## File: src/shared/components/.gitkeep
````

````

## File: src/shared/lib/texto.ts
````typescript
/**
 * Normaliza un texto para comparar nombres dichos por voz:
 * minúsculas, sin tildes, sin signos y con espacios simples.
 * "  Empanadas de Queso! " → "empanadas de queso"
 */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9ñ\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Quita el plural simple de cada palabra para comparar productos:
 * "empanadas" → "empanada", "panes" → "pan", "limones" → "limon", "leches" → "leche".
 */
export function singularizar(texto: string): string {
  return normalizarTexto(texto)
    .split(" ")
    .map((palabra) => {
      // pan-es, papel-es, limon-es, flor-es: el singular termina en consonante.
      if (palabra.length > 4 && /[lnrdjy]es$/.test(palabra)) return palabra.slice(0, -2);
      if (palabra.length > 3 && palabra.endsWith("s")) return palabra.slice(0, -1);
      return palabra;
    })
    .join(" ");
}

/** "doña rosa" → "Doña Rosa" */
export function capitalizarNombre(nombre: string): string {
  return nombre
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((p) => p.charAt(0).toLocaleUpperCase("es") + p.slice(1).toLocaleLowerCase("es"))
    .join(" ");
}

/** Redondea a centavos evitando errores de coma flotante (0.1 + 0.2). */
export function redondearDinero(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/** 3.5 → "$3.50" */
export function formatearDinero(valor: number): string {
  return `$${redondearDinero(valor).toFixed(2)}`;
}
````

## File: supabase/schema.sql
````sql
-- ════════════════════════════════════════════════════════════════════
-- CuadraIA — esquema de base de datos
-- Pégalo completo en Supabase → SQL Editor → New query → Run.
-- Se puede ejecutar varias veces: no borra ni duplica nada.
-- ════════════════════════════════════════════════════════════════════

-- ── movimientos: ventas, gastos y fiados de la caja ──────────────────
create table if not exists public.movimientos (
  id              uuid primary key default gen_random_uuid(),
  tipo            text not null check (tipo in ('venta', 'gasto', 'fiado')),
  concepto        text not null,
  cantidad        numeric not null default 1 check (cantidad > 0),
  precio_unitario numeric not null default 0 check (precio_unitario >= 0),
  total           numeric not null check (total >= 0),
  cliente         text,
  pagado          boolean not null default true,
  origen          text not null default 'manual' check (origen in ('voz', 'manual')),
  creado_en       timestamptz not null default now()
);
create index if not exists movimientos_creado_en_idx on public.movimientos (creado_en desc);

-- ── productos: inventario ────────────────────────────────────────────
create table if not exists public.productos (
  id             uuid primary key default gen_random_uuid(),
  nombre         text not null,
  precio_venta   numeric not null default 0 check (precio_venta >= 0),
  costo          numeric not null default 0 check (costo >= 0),
  stock          integer not null default 0 check (stock >= 0),
  stock_minimo   integer not null default 0 check (stock_minimo >= 0),
  actualizado_en timestamptz not null default now()
);

-- ── fiados: libreta de cuentas por cobrar ────────────────────────────
create table if not exists public.fiados (
  id              uuid primary key default gen_random_uuid(),
  cliente         text not null,
  concepto        text not null,
  monto_pendiente numeric not null check (monto_pendiente >= 0),
  estado          text not null default 'pendiente' check (estado in ('pendiente', 'pagado')),
  creado_en       timestamptz not null default now()
);
create index if not exists fiados_estado_idx on public.fiados (estado);

-- ── Permisos (RLS) ───────────────────────────────────────────────────
-- MODO DEMO: cualquiera con la anon key puede leer y escribir.
-- Sirve para el concurso; antes de publicar la app hay que agregar login
-- y cambiar estas políticas para que cada negocio vea solo sus datos.
alter table public.movimientos enable row level security;
alter table public.productos   enable row level security;
alter table public.fiados      enable row level security;

drop policy if exists "demo acceso total" on public.movimientos;
drop policy if exists "demo acceso total" on public.productos;
drop policy if exists "demo acceso total" on public.fiados;
create policy "demo acceso total" on public.movimientos for all to anon, authenticated using (true) with check (true);
create policy "demo acceso total" on public.productos   for all to anon, authenticated using (true) with check (true);
create policy "demo acceso total" on public.fiados      for all to anon, authenticated using (true) with check (true);

-- ── Productos de ejemplo (solo si la tabla está vacía) ───────────────
-- Coinciden con los ejemplos rápidos del modo mostrador.
insert into public.productos (nombre, precio_venta, costo, stock, stock_minimo)
select * from (values
  ('Empanada',     1.25, 0.60, 30,  5),
  ('Jugo natural', 1.00, 0.40, 20,  5),
  ('Cola',         0.75, 0.45, 24,  6),
  ('Pan',          0.15, 0.08, 50, 10),
  ('Leche',        1.10, 0.90, 12,  3),
  ('Salchipapa',   2.50, 1.20, 15,  3)
) as v(nombre, precio_venta, costo, stock, stock_minimo)
where not exists (select 1 from public.productos);

-- Que la API vea las tablas nuevas de inmediato (evita el error PGRST205).
notify pgrst, 'reload schema';
````

## File: AGENTS.md
````markdown
This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
````

## File: LICENSE
````
The MIT License (MIT)

Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: tsconfig.json
````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": [
        "./src/*"
      ],
      "@/assets/*": [
        "./assets/*"
      ]
    }
  },
  "include": [
    "**/*.ts",
    "**/*.tsx",
    ".expo/types/**/*.ts",
    "expo-env.d.ts"
  ]
}
````

## File: src/app/(tabs)/_layout.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#208AEF" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Caja",
          headerShown: false, // el dashboard tiene su propio encabezado
          tabBarIcon: ({ color, size }) => <Ionicons name="cash-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="inventario"
        options={{
          title: "Inventario",
          tabBarIcon: ({ color, size }) => <Ionicons name="cube-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="fiados"
        options={{
          title: "Fiados",
          tabBarIcon: ({ color, size }) => <Ionicons name="people-outline" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
````

## File: src/app/(tabs)/fiados.tsx
````typescript
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { nuevoFiadoSchema, type EstadoFiado } from "@/features/fiados/schemas/fiado.schema";

type FiadoLocal = {
  id: string;
  cliente_nombre: string;
  monto: number;
  estado: EstadoFiado;
};

/**
 * Placeholder de Fiados: registra deudas solo en memoria (useState)
 * y las valida con el mismo schema que usará el service de Supabase.
 */
export default function FiadosScreen() {
  const [cliente, setCliente] = useState("");
  const [monto, setMonto] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fiados, setFiados] = useState<FiadoLocal[]>([]);

  const totalPendiente = fiados.filter((f) => f.estado !== "pagado").reduce((total, f) => total + f.monto, 0);

  const registrar = () => {
    const resultado = nuevoFiadoSchema.safeParse({
      cliente_nombre: cliente,
      monto: Number(monto.replace(",", ".")),
    });
    if (!resultado.success) {
      setError(resultado.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    const { data } = resultado;
    setFiados((prev) => [
      { id: String(Date.now()), cliente_nombre: data.cliente_nombre, monto: data.monto, estado: "pendiente" },
      ...prev,
    ]);
    setCliente("");
    setMonto("");
    setError(null);
  };

  const marcarPagado = (id: string) => {
    setFiados((prev) => prev.map((f) => (f.id === id ? { ...f, estado: "pagado" } : f)));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.etiqueta}>Te deben</Text>
      <Text style={styles.total}>${totalPendiente.toFixed(2)}</Text>

      <TextInput style={styles.input} placeholder="Cliente (ej. Doña Rosa)" value={cliente} onChangeText={setCliente} />
      <TextInput
        style={styles.input}
        placeholder="Monto"
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.boton} onPress={registrar}>
        <Text style={styles.botonTexto}>Registrar fiado</Text>
      </Pressable>

      <FlatList
        data={fiados}
        keyExtractor={(f) => f.id}
        ListEmptyComponent={<Text style={styles.vacio}>Nadie te debe por ahora.</Text>}
        renderItem={({ item }) => {
          const pagado = item.estado === "pagado";
          return (
            <View style={styles.item}>
              <View style={styles.flex}>
                <Text style={[styles.nombre, pagado && styles.pagado]}>{item.cliente_nombre}</Text>
                <Text style={styles.detalle}>${item.monto.toFixed(2)}</Text>
              </View>
              {pagado ? (
                <Text style={styles.detalle}>Pagado ✓</Text>
              ) : (
                <Pressable style={styles.pagarBoton} onPress={() => marcarPagado(item.id)}>
                  <Text style={styles.pagarTexto}>Marcar pagado</Text>
                </Pressable>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  etiqueta: { fontSize: 14, opacity: 0.6, textAlign: "center" },
  total: { fontSize: 36, fontWeight: "700", textAlign: "center", marginBottom: 8 },
  flex: { flex: 1 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, fontSize: 16 },
  error: { color: "#D93025" },
  boton: { backgroundColor: "#208AEF", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  vacio: { textAlign: "center", opacity: 0.5, marginTop: 20 },
  item: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  nombre: { fontSize: 16, fontWeight: "600" },
  pagado: { textDecorationLine: "line-through", opacity: 0.5 },
  detalle: { opacity: 0.6 },
  pagarBoton: { backgroundColor: "#1E8E3E", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  pagarTexto: { color: "#fff", fontWeight: "600" },
});
````

## File: src/app/(tabs)/inventario.tsx
````typescript
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { nuevoProductoSchema } from "@/features/inventario/schemas/producto.schema";

type ProductoLocal = {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
};

/**
 * Placeholder de Inventario: agrega productos solo en memoria (useState)
 * y los valida con el mismo schema que usará el service de Supabase.
 */
export default function InventarioScreen() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [productos, setProductos] = useState<ProductoLocal[]>([]);

  const agregar = () => {
    const resultado = nuevoProductoSchema.safeParse({
      nombre,
      precio: Number(precio.replace(",", ".")),
      stock: stock === "" ? undefined : Number(stock),
    });
    if (!resultado.success) {
      setError(resultado.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    const { data } = resultado;
    setProductos((prev) => [...prev, { id: String(Date.now()), nombre: data.nombre, precio: data.precio, stock: data.stock }]);
    setNombre("");
    setPrecio("");
    setStock("");
    setError(null);
  };

  const cambiarStock = (id: string, delta: number) => {
    setProductos((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)));
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Nombre (ej. Cola 500 ml)" value={nombre} onChangeText={setNombre} />
      <View style={styles.fila}>
        <TextInput
          style={[styles.input, styles.flex]}
          placeholder="Precio"
          keyboardType="decimal-pad"
          value={precio}
          onChangeText={setPrecio}
        />
        <TextInput
          style={[styles.input, styles.flex]}
          placeholder="Stock"
          keyboardType="number-pad"
          value={stock}
          onChangeText={setStock}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.boton} onPress={agregar}>
        <Text style={styles.botonTexto}>Agregar producto</Text>
      </Pressable>

      <FlatList
        data={productos}
        keyExtractor={(p) => p.id}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay productos.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.flex}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.detalle}>${item.precio.toFixed(2)}</Text>
            </View>
            <Pressable style={styles.stockBoton} onPress={() => cambiarStock(item.id, -1)}>
              <Text style={styles.stockTexto}>−</Text>
            </Pressable>
            <Text style={styles.stock}>{item.stock}</Text>
            <Pressable style={styles.stockBoton} onPress={() => cambiarStock(item.id, 1)}>
              <Text style={styles.stockTexto}>+</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  fila: { flexDirection: "row", gap: 10 },
  flex: { flex: 1 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, fontSize: 16 },
  error: { color: "#D93025" },
  boton: { backgroundColor: "#208AEF", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  vacio: { textAlign: "center", opacity: 0.5, marginTop: 20 },
  item: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
  nombre: { fontSize: 16, fontWeight: "600" },
  detalle: { opacity: 0.6 },
  stockBoton: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#eee", alignItems: "center", justifyContent: "center" },
  stockTexto: { fontSize: 20, fontWeight: "600" },
  stock: { minWidth: 28, textAlign: "center", fontSize: 16 },
});
````

## File: src/features/fiados/schemas/fiado.schema.ts
````typescript
import { z } from "zod";

export const estadoFiadoSchema = z.enum(["pendiente", "abonado", "pagado"]);

/** Campos editables de un fiado (sin valores por defecto). */
const fiadoBaseSchema = z.object({
  cliente_nombre: z.string().trim().min(1, "El nombre del cliente es obligatorio").max(100),
  monto: z.number().positive("El monto debe ser mayor a 0"),
  saldo_pendiente: z.number().nonnegative(),
  estado: estadoFiadoSchema,
  nota: z.string().trim().max(200).nullish(),
});

/** Fila de la tabla `fiados` tal como la devuelve Supabase. */
export const fiadoSchema = fiadoBaseSchema.extend({
  id: z.uuid(),
  creado_en: z.iso.datetime({ offset: true }),
});

/**
 * Datos para registrar un fiado nuevo.
 * El saldo y el estado los calcula el service (saldo = monto, estado = pendiente).
 */
export const nuevoFiadoSchema = fiadoBaseSchema.pick({
  cliente_nombre: true,
  monto: true,
  nota: true,
});

/** Datos para editar un fiado: solo se envían los campos que cambian. */
export const actualizarFiadoSchema = fiadoBaseSchema.partial();

/** Abono de un cliente a su deuda. */
export const abonoSchema = z.number().positive("El abono debe ser mayor a 0");

export type EstadoFiado = z.infer<typeof estadoFiadoSchema>;
export type Fiado = z.infer<typeof fiadoSchema>;
export type NuevoFiado = z.input<typeof nuevoFiadoSchema>;
export type ActualizarFiado = z.input<typeof actualizarFiadoSchema>;
````

## File: src/features/fiados/services/fiados.service.ts
````typescript
import { supabase } from "@/shared/lib/supabase";

import {
  abonoSchema,
  actualizarFiadoSchema,
  fiadoSchema,
  nuevoFiadoSchema,
  type ActualizarFiado,
  type Fiado,
  type NuevoFiado,
} from "../schemas/fiado.schema";

const TABLA = "fiados";

export async function listarFiados(): Promise<Fiado[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("creado_en", { ascending: false });
  if (error) throw error;
  return fiadoSchema.array().parse(data);
}

export async function listarFiadosPendientes(): Promise<Fiado[]> {
  const { data, error } = await supabase
    .from(TABLA)
    .select("*")
    .neq("estado", "pagado")
    .order("creado_en", { ascending: true });
  if (error) throw error;
  return fiadoSchema.array().parse(data);
}

export async function obtenerFiado(id: string): Promise<Fiado | null> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? fiadoSchema.parse(data) : null;
}

export async function crearFiado(input: NuevoFiado): Promise<Fiado> {
  const nuevo = nuevoFiadoSchema.parse(input);
  const payload = { ...nuevo, saldo_pendiente: nuevo.monto, estado: "pendiente" as const };
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return fiadoSchema.parse(data);
}

export async function actualizarFiado(id: string, cambios: ActualizarFiado): Promise<Fiado> {
  const payload = actualizarFiadoSchema.parse(cambios);
  const { data, error } = await supabase.from(TABLA).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return fiadoSchema.parse(data);
}

/** Resta el abono del saldo y actualiza el estado (abonado o pagado). */
export async function registrarAbono(fiado: Fiado, abono: number): Promise<Fiado> {
  const monto = abonoSchema.parse(abono);
  const saldo = Math.max(0, fiado.saldo_pendiente - monto);
  return actualizarFiado(fiado.id, {
    saldo_pendiente: saldo,
    estado: saldo === 0 ? "pagado" : "abonado",
  });
}

export async function eliminarFiado(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
````

## File: src/features/inventario/schemas/producto.schema.ts
````typescript
import { z } from "zod";

export const unidadSchema = z.enum(["unidad", "kg", "litro", "paquete"]);

/** Campos editables de un producto (sin valores por defecto). */
const productoBaseSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  precio: z.number().nonnegative("El precio no puede ser negativo"),
  stock: z.number().int("El stock debe ser un número entero").nonnegative(),
  stock_minimo: z.number().int().nonnegative(),
  unidad: unidadSchema,
});

/** Fila de la tabla `productos` tal como la devuelve Supabase. */
export const productoSchema = productoBaseSchema.extend({
  id: z.uuid(),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos para crear un producto. */
export const nuevoProductoSchema = productoBaseSchema.extend({
  stock: z.number().int("El stock debe ser un número entero").nonnegative().default(0),
  stock_minimo: z.number().int().nonnegative().default(0),
  unidad: unidadSchema.default("unidad"),
});

/** Datos para editar un producto: solo se envían los campos que cambian. */
export const actualizarProductoSchema = productoBaseSchema.partial();

export type Unidad = z.infer<typeof unidadSchema>;
export type Producto = z.infer<typeof productoSchema>;
export type NuevoProducto = z.input<typeof nuevoProductoSchema>;
export type ActualizarProducto = z.input<typeof actualizarProductoSchema>;
````

## File: src/features/inventario/services/productos.service.ts
````typescript
import { supabase } from "@/shared/lib/supabase";

import {
  actualizarProductoSchema,
  nuevoProductoSchema,
  productoSchema,
  type ActualizarProducto,
  type NuevoProducto,
  type Producto,
} from "../schemas/producto.schema";

const TABLA = "productos";

export async function listarProductos(): Promise<Producto[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("nombre");
  if (error) throw error;
  return productoSchema.array().parse(data);
}

export async function obtenerProducto(id: string): Promise<Producto | null> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? productoSchema.parse(data) : null;
}

export async function crearProducto(input: NuevoProducto): Promise<Producto> {
  const payload = nuevoProductoSchema.parse(input);
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return productoSchema.parse(data);
}

export async function actualizarProducto(id: string, cambios: ActualizarProducto): Promise<Producto> {
  const payload = actualizarProductoSchema.parse(cambios);
  const { data, error } = await supabase.from(TABLA).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return productoSchema.parse(data);
}

export async function eliminarProducto(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
````

## File: src/features/voz-mostrador/hooks/useOrdenVoz.ts
````typescript
import * as Speech from "expo-speech";
import { useCallback, useEffect, useState } from "react";

import { ErrorIA, type AudioIA, type ProveedorIA } from "@/shared/lib/ia";

import type { ProductoInventario } from "../schemas/tablasNegocio.schema";
import {
  deshacerOperacion,
  ejecutarOrdenVoz,
  resumenHablado,
  type OperacionEjecutada,
} from "../services/ejecutarOrdenVoz.service";
import { interpretarAudioVoz, interpretarOrdenVoz, type OrdenInterpretada } from "../services/iaParser.service";
import { listarInventario } from "../services/inventarioNegocio.service";

export type EstadoMostrador = "listo" | "escuchando" | "procesando" | "confirmando";

/** Una orden puede llegar escrita (texto, ejemplo o voz en vivo) o como audio grabado. */
export type EntradaOrden = { tipo: "texto"; texto: string } | { tipo: "audio"; audio: AudioIA };

const OPCIONES_VOZ = { language: "es-ES", rate: 1.0 } as const;

/** Lee en voz alta cortando lo que se estuviera diciendo. */
export function hablar(texto: string) {
  Speech.stop();
  Speech.speak(texto, OPCIONES_VOZ);
}

/**
 * Flujo completo de una orden: interpretar con IA → registrar en Supabase →
 * mostrar tarjetas → responder hablando. También permite deshacer operaciones.
 */
export function useOrdenVoz() {
  const [estado, setEstado] = useState<EstadoMostrador>("listo");
  const [inventario, setInventario] = useState<ProductoInventario[]>([]);
  const [resultados, setResultados] = useState<OperacionEjecutada[]>([]);
  const [respuesta, setRespuesta] = useState("");
  /** Texto de la orden en curso: lo escrito o lo que la IA escuchó en el audio. */
  const [textoOrden, setTextoOrden] = useState("");
  const [proveedor, setProveedor] = useState<ProveedorIA | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deshaciendo, setDeshaciendo] = useState<string | null>(null);

  const recargarInventario = useCallback(async () => {
    try {
      const productos = await listarInventario();
      setInventario(productos);
      return productos;
    } catch {
      // Sin inventario la IA igual funciona si el dueño dice los precios.
      return [];
    }
  }, []);

  useEffect(() => {
    void recargarInventario();
    return () => {
      Speech.stop();
    };
  }, [recargarInventario]);

  const procesar = useCallback(
    async (entrada: EntradaOrden) => {
      setEstado("procesando");
      setError(null);
      setResultados([]);
      setRespuesta("");
      setTextoOrden(entrada.tipo === "texto" ? entrada.texto : "");
      try {
        const orden: OrdenInterpretada =
          entrada.tipo === "texto"
            ? await interpretarOrdenVoz(entrada.texto, inventario)
            : await interpretarAudioVoz(entrada.audio, inventario);
        setProveedor(orden.proveedor);
        if (orden.transcripcion) setTextoOrden(orden.transcripcion);

        if (orden.operaciones.length === 0) {
          setRespuesta(orden.respuestaHablada);
          hablar(orden.respuestaHablada);
          setEstado("listo");
          return;
        }

        const ejecutadas = await ejecutarOrdenVoz(orden.operaciones, inventario);
        const textoFinal = resumenHablado(ejecutadas, orden.respuestaHablada);
        setResultados(ejecutadas);
        setRespuesta(textoFinal);
        hablar(textoFinal);
        setEstado("confirmando");
        void recargarInventario(); // stock actualizado para la próxima orden
      } catch (e) {
        const mensaje =
          e instanceof ErrorIA || e instanceof Error ? e.message : "Algo salió mal. Inténtalo de nuevo.";
        // En desarrollo se muestra también el motivo técnico (qué respondió cada proveedor).
        const detalle =
          __DEV__ && e instanceof ErrorIA && Array.isArray(e.detalle) ? `\n\n[detalle] ${e.detalle.join(" | ")}` : "";
        if (__DEV__) console.warn("[IA] Error procesando la orden", e instanceof ErrorIA ? e.detalle : e);
        setError(mensaje + detalle);
        hablar(mensaje);
        setEstado("listo");
      }
    },
    [inventario, recargarInventario],
  );

  const deshacer = useCallback(
    async (clave: string) => {
      const objetivo = resultados.find((r) => r.clave === clave);
      if (!objetivo) return;
      setDeshaciendo(clave);
      try {
        const deshecha = await deshacerOperacion(objetivo);
        setResultados((prev) => prev.map((r) => (r.clave === clave ? deshecha : r)));
        hablar(`Listo, borré ${objetivo.operacion.concepto}.`);
        void recargarInventario();
      } catch {
        setError(`No pude deshacer ${objetivo.operacion.concepto}. Revisa tu conexión.`);
      } finally {
        setDeshaciendo(null);
      }
    },
    [resultados, recargarInventario],
  );

  /** Vuelve a la pantalla inicial para una nueva orden. */
  const nuevaOrden = useCallback(() => {
    Speech.stop();
    setResultados([]);
    setRespuesta("");
    setTextoOrden("");
    setError(null);
    setEstado("listo");
  }, []);

  return {
    estado,
    setEstado,
    inventario,
    resultados,
    respuesta,
    textoOrden,
    proveedor,
    error,
    deshaciendo,
    procesar,
    deshacer,
    nuevaOrden,
  };
}
````

## File: src/features/voz-mostrador/services/iaParser.service.ts
````typescript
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
````

## File: src/shared/lib/ia.ts
````typescript
import type { z } from "zod";

/**
 * Cliente de IA con respaldo automático:
 *   1) Gemini (Google AI Studio)  →  2) OpenRouter si Gemini falla.
 *   Con audio solo se usa Gemini (es el que puede escucharlo).
 *
 * Gemini se salta si: no hay key, error de red, timeout, 429 (cuota),
 * error del servidor, respuesta vacía o JSON que no pasa el schema de Zod.
 * El usuario no se entera de la caída: solo ve el resultado.
 */

// Modelos: cámbialos aquí si Google u OpenRouter retiran alguno.
const MODELO_GEMINI = "gemini-3.5-flash";
const MODELO_OPENROUTER = "openrouter/free"; // elige un modelo gratuito disponible
const TIMEOUT_MS = 15_000;
const TIMEOUT_AUDIO_MS = 30_000; // subir y escuchar audio tarda más

const GEMINI_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const OPENROUTER_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY;

export type ProveedorIA = "gemini" | "openrouter";

export type RespuestaIA<T> = {
  datos: T;
  proveedor: ProveedorIA;
};

/** Error con un mensaje que se puede mostrar tal cual al usuario. */
export class ErrorIA extends Error {
  constructor(
    mensaje: string,
    readonly detalle?: unknown,
  ) {
    super(mensaje);
    this.name = "ErrorIA";
  }
}

/** Audio en base64 para que la IA lo escuche (solo Gemini acepta audio). */
export type AudioIA = {
  base64: string;
  /** p. ej. "audio/m4a" (Android/iOS) o "audio/webm" (navegador). */
  mimeType: string;
};

type PeticionIA<S extends z.ZodType> = {
  /** Instrucciones de sistema: rol, reglas y formato JSON esperado. */
  instrucciones: string;
  /** Mensaje del usuario (la orden, los datos a analizar…). */
  mensaje: string;
  /** Audio opcional que acompaña al mensaje. */
  audio?: AudioIA;
  /** Schema con el que se valida la respuesta de cualquiera de los dos proveedores. */
  schema: S;
  temperatura?: number;
};

export async function generarJSON<S extends z.ZodType>(peticion: PeticionIA<S>): Promise<RespuestaIA<z.output<S>>> {
  const fallos: string[] = [];

  if (GEMINI_KEY) {
    try {
      const texto = await llamarGemini(peticion);
      return { datos: validar(texto, peticion.schema), proveedor: "gemini" };
    } catch (error) {
      fallos.push(`Gemini: ${describirError(error)}`);
      if (__DEV__) console.warn("[IA] Gemini falló, usando OpenRouter.", error);
    }
  } else {
    fallos.push("Gemini: falta EXPO_PUBLIC_GEMINI_API_KEY");
  }

  if (peticion.audio) {
    // El respaldo gratuito de OpenRouter no garantiza modelos que escuchen audio.
    throw new ErrorIA("No pude entender el audio. Inténtalo otra vez o escribe la orden.", fallos);
  }

  if (OPENROUTER_KEY) {
    try {
      const texto = await llamarOpenRouter(peticion);
      return { datos: validar(texto, peticion.schema), proveedor: "openrouter" };
    } catch (error) {
      fallos.push(`OpenRouter: ${describirError(error)}`);
      if (__DEV__) console.warn("[IA] OpenRouter también falló.", error);
    }
  } else {
    fallos.push("OpenRouter: falta EXPO_PUBLIC_OPENROUTER_API_KEY");
  }

  throw new ErrorIA("No pude conectarme con la IA. Revisa tu internet e inténtalo de nuevo.", fallos);
}

// ───────────────────────── Proveedores ─────────────────────────

async function llamarGemini({ instrucciones, mensaje, audio, temperatura = 0.2 }: PeticionIA<z.ZodType>): Promise<string> {
  const partes: object[] = [];
  if (audio) partes.push({ inlineData: { mimeType: audio.mimeType, data: audio.base64 } });
  partes.push({ text: mensaje });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODELO_GEMINI}:generateContent`;
  const respuesta = await fetchConTimeout(url, audio ? TIMEOUT_AUDIO_MS : TIMEOUT_MS, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY ?? "" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: instrucciones }] },
      contents: [{ role: "user", parts: partes }],
      generationConfig: { responseMimeType: "application/json", temperature: temperatura },
    }),
  });

  const json = (await respuesta.json()) as {
    candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  };
  const texto = json.candidates?.[0]?.content?.parts
    ?.filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("");
  if (!texto) throw new Error("Gemini devolvió una respuesta vacía");
  return texto;
}

async function llamarOpenRouter({ instrucciones, mensaje, temperatura = 0.2 }: PeticionIA<z.ZodType>): Promise<string> {
  const respuesta = await fetchConTimeout("https://openrouter.ai/api/v1/chat/completions", TIMEOUT_MS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_KEY ?? ""}`,
      "X-Title": "CuadraIA",
    },
    body: JSON.stringify({
      model: MODELO_OPENROUTER,
      messages: [
        { role: "system", content: `${instrucciones}\n\nResponde SOLO con el objeto JSON, sin texto adicional.` },
        { role: "user", content: mensaje },
      ],
      response_format: { type: "json_object" },
      temperature: temperatura,
    }),
  });

  const json = (await respuesta.json()) as { choices?: { message?: { content?: string | null } }[] };
  const texto = json.choices?.[0]?.message?.content;
  if (!texto) throw new Error("OpenRouter devolvió una respuesta vacía");
  return texto;
}

// ───────────────────────── Utilidades ─────────────────────────

class ErrorHTTP extends Error {
  constructor(readonly status: number, cuerpo: string) {
    super(`HTTP ${status}${status === 429 ? " (cuota excedida)" : ""}: ${cuerpo.slice(0, 200)}`);
    this.name = "ErrorHTTP";
  }
}

async function fetchConTimeout(url: string, timeoutMs: number, init: RequestInit): Promise<Response> {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), timeoutMs);
  try {
    const respuesta = await fetch(url, { ...init, signal: controlador.signal });
    if (!respuesta.ok) throw new ErrorHTTP(respuesta.status, await respuesta.text().catch(() => ""));
    return respuesta;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Tiempo de espera agotado (${timeoutMs / 1000} s)`);
    }
    throw error;
  } finally {
    clearTimeout(temporizador);
  }
}

/** Extrae el JSON aunque el modelo lo envuelva en ```json … ``` o agregue texto. */
export function extraerJSON(texto: string): unknown {
  const limpio = texto.replace(/```(?:json)?/gi, "").trim();
  try {
    return JSON.parse(limpio);
  } catch {
    const inicio = limpio.indexOf("{");
    const fin = limpio.lastIndexOf("}");
    if (inicio === -1 || fin <= inicio) throw new Error("La respuesta no contiene JSON");
    return JSON.parse(limpio.slice(inicio, fin + 1));
  }
}

function validar<S extends z.ZodType>(texto: string, schema: S): z.output<S> {
  const resultado = schema.safeParse(extraerJSON(texto));
  if (!resultado.success) {
    throw new Error(`JSON inválido según Zod: ${resultado.error.issues.map((i) => i.message).join("; ")}`);
  }
  return resultado.data;
}

function describirError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
````

## File: .env.example
````
# Copia este archivo como .env y completa los valores. Nunca subas .env al repositorio.
#
# OJO: toda variable EXPO_PUBLIC_ se incrusta en el bundle de la app y cualquiera
# que descargue el APK puede leerla. La anon key de Supabase está pensada para eso
# (la protegen las políticas RLS), pero las keys de Gemini y OpenRouter no:
# úsalas así solo en desarrollo y muévelas a una Edge Function antes de publicar.

# Supabase → Project Settings → API
EXPO_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key

# Google AI Studio → Get API key
EXPO_PUBLIC_GEMINI_API_KEY=tu-gemini-api-key

# openrouter.ai → Keys
EXPO_PUBLIC_OPENROUTER_API_KEY=tu-openrouter-api-key
````

## File: .gitignore
````
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files

# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# local env files
.env*.local

# typescript
*.tsbuildinfo

example

# generated native folders
/ios
/android

# variables de entorno (usa .env.example como plantilla)
.env
````

## File: src/app/(tabs)/index.tsx
````typescript
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BotonModoMostrador } from "@/features/caja/components/BotonModoMostrador";
import { COLORES } from "@/features/caja/components/colores";
import { GridKpis } from "@/features/caja/components/GridKpis";
import { HeaderNegocio } from "@/features/caja/components/HeaderNegocio";
import { ItemMovimiento } from "@/features/caja/components/ItemMovimiento";
import { TarjetaDiagnosticoIA } from "@/features/caja/components/TarjetaDiagnosticoIA";
import { useDiagnosticoIA } from "@/features/caja/hooks/useDiagnosticoIA";
import { useKpisCaja, type Periodo } from "@/features/caja/hooks/useKpisCaja";
import { useMovimientosCaja } from "@/features/caja/hooks/useMovimientosCaja";

const NOMBRE_NEGOCIO = "Mi tienda";
const ALTO_BOTON_FLOTANTE = 80;

/** Dashboard de Caja: KPIs, diagnóstico IA y lista de movimientos del periodo. */
export default function CajaScreen() {
  const [periodo, setPeriodo] = useState<Periodo>("hoy");
  const { movimientos, porCobrar, cargando, refrescando, error, refrescar } = useMovimientosCaja(periodo);
  const kpis = useKpisCaja(movimientos, porCobrar);
  const diagnostico = useDiagnosticoIA(movimientos, porCobrar, periodo);

  const encabezado = (
    <View>
      <HeaderNegocio nombreNegocio={NOMBRE_NEGOCIO} periodo={periodo} onCambiarPeriodo={setPeriodo} />
      <GridKpis kpis={kpis} />
      <TarjetaDiagnosticoIA
        consejo={diagnostico.consejo}
        cargando={diagnostico.cargando}
        error={diagnostico.error}
        onAnalizar={diagnostico.analizar}
      />
      <Text style={styles.subtitulo}>Movimientos</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.pantalla} edges={["top"]}>
      <FlatList
        data={movimientos}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <ItemMovimiento movimiento={item} />}
        ListHeaderComponent={encabezado}
        ListEmptyComponent={
          cargando ? (
            <ActivityIndicator style={styles.cargando} color={COLORES.primario} />
          ) : error ? null : (
            <Text style={styles.vacio}>Aún no hay movimientos. Usa el modo mostrador para registrar tu primera venta.</Text>
          )
        }
        refreshControl={<RefreshControl refreshing={refrescando} onRefresh={refrescar} tintColor={COLORES.primario} />}
        contentContainerStyle={[styles.contenido, { paddingBottom: ALTO_BOTON_FLOTANTE + 24 }]}
      />
      <BotonModoMostrador onPress={() => router.push("/modo-mostrador")} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 16 },
  subtitulo: { fontSize: 18, fontWeight: "700", color: COLORES.texto, marginTop: 4, marginBottom: 10 },
  error: { color: COLORES.gasto, marginBottom: 10 },
  cargando: { marginTop: 24 },
  vacio: { textAlign: "center", color: COLORES.textoSuave, marginTop: 16, paddingHorizontal: 24 },
});
````

## File: src/app/_layout.tsx
````typescript
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Pantalla completa y oscura, con su propio botón de cerrar */}
        <Stack.Screen
          name="modo-mostrador"
          options={{ headerShown: false, presentation: "fullScreenModal", animation: "fade" }}
        />
      </Stack>
    </>
  );
}
````

## File: src/features/caja/schemas/movimiento.schema.ts
````typescript
import { z } from "zod";

/** Debe coincidir con el CHECK de la columna `movimientos.tipo` en Supabase. */
export const tipoMovimientoSchema = z.enum(["venta", "gasto", "fiado"]);
export const origenMovimientoSchema = z.enum(["voz", "manual"]);

/**
 * Prefijo con el que se guardan los abonos de clientes.
 * La tabla no tiene tipo 'abono': un abono es una `venta` (dinero que entra)
 * con concepto "Abono de <cliente>".
 */
export const PREFIJO_ABONO = "Abono de ";

/** Campos editables de un movimiento (sin valores por defecto). */
const movimientoBaseSchema = z.object({
  tipo: tipoMovimientoSchema,
  concepto: z.string().trim().min(1, "Escribe qué se vendió o pagó").max(200),
  cantidad: z.number().positive("La cantidad debe ser mayor a 0"),
  precio_unitario: z.number().nonnegative("El precio no puede ser negativo"),
  total: z.number().nonnegative("El total no puede ser negativo"),
  cliente: z.string().trim().min(1).max(100).nullish(),
  pagado: z.boolean(),
  origen: origenMovimientoSchema,
});

/** Fila de la tabla `movimientos` tal como la devuelve Supabase. */
export const movimientoSchema = movimientoBaseSchema.extend({
  id: z.uuid(),
  // numeric de Postgres puede llegar como texto según la configuración: se convierte a número.
  cantidad: z.coerce.number(),
  precio_unitario: z.coerce.number(),
  total: z.coerce.number(),
  creado_en: z.iso.datetime({ offset: true }),
});

/**
 * Datos para crear un movimiento (formulario manual o voz).
 * - `cantidad` por defecto 1 y `origen` por defecto 'manual'.
 * - `pagado` por defecto: true para venta/gasto, false para fiado.
 * - Un fiado siempre necesita cliente.
 * Listo para usar con `zodResolver(nuevoMovimientoSchema)` en React Hook Form.
 */
export const nuevoMovimientoSchema = movimientoBaseSchema
  .extend({
    cantidad: z.number().positive("La cantidad debe ser mayor a 0").default(1),
    pagado: z.boolean().optional(),
    origen: origenMovimientoSchema.default("manual"),
  })
  .superRefine((m, ctx) => {
    if (m.tipo === "fiado" && !m.cliente) {
      ctx.addIssue({ code: "custom", path: ["cliente"], message: "Un fiado necesita el nombre del cliente" });
    }
  })
  .transform((m) => ({ ...m, pagado: m.pagado ?? m.tipo !== "fiado" }));

/** Datos para editar un movimiento: solo se envían los campos que cambian. */
export const actualizarMovimientoSchema = movimientoBaseSchema.partial();

export type TipoMovimiento = z.infer<typeof tipoMovimientoSchema>;
export type OrigenMovimiento = z.infer<typeof origenMovimientoSchema>;
export type Movimiento = z.infer<typeof movimientoSchema>;
export type NuevoMovimiento = z.input<typeof nuevoMovimientoSchema>;
export type ActualizarMovimiento = z.input<typeof actualizarMovimientoSchema>;

/** Un abono es una venta cuyo concepto empieza con "Abono de ". */
export function esAbono(m: Pick<Movimiento, "tipo" | "concepto">): boolean {
  return m.tipo === "venta" && m.concepto.startsWith(PREFIJO_ABONO);
}
````

## File: src/features/caja/services/movimientos.service.ts
````typescript
import { supabase } from "@/shared/lib/supabase";

import {
  actualizarMovimientoSchema,
  movimientoSchema,
  nuevoMovimientoSchema,
  type ActualizarMovimiento,
  type Movimiento,
  type NuevoMovimiento,
} from "../schemas/movimiento.schema";

const TABLA = "movimientos";

/** Movimientos del más reciente al más antiguo; con `desde`, solo los posteriores a esa fecha. */
export async function listarMovimientos(opciones: { desde?: Date } = {}): Promise<Movimiento[]> {
  let consulta = supabase.from(TABLA).select("*");
  if (opciones.desde) consulta = consulta.gte("creado_en", opciones.desde.toISOString());
  const { data, error } = await consulta.order("creado_en", { ascending: false });
  if (error) throw error;
  return movimientoSchema.array().parse(data);
}

export async function obtenerMovimiento(id: string): Promise<Movimiento | null> {
  const { data, error } = await supabase.from(TABLA).select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? movimientoSchema.parse(data) : null;
}

export async function crearMovimiento(input: NuevoMovimiento): Promise<Movimiento> {
  const payload = nuevoMovimientoSchema.parse(input);
  const { data, error } = await supabase.from(TABLA).insert(payload).select().single();
  if (error) throw error;
  return movimientoSchema.parse(data);
}

export async function actualizarMovimiento(id: string, cambios: ActualizarMovimiento): Promise<Movimiento> {
  const payload = actualizarMovimientoSchema.parse(cambios);
  const { data, error } = await supabase.from(TABLA).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return movimientoSchema.parse(data);
}

export async function eliminarMovimiento(id: string): Promise<void> {
  const { error } = await supabase.from(TABLA).delete().eq("id", id);
  if (error) throw error;
}
````

## File: src/shared/lib/supabase.ts
````typescript
import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Faltan EXPO_PUBLIC_SUPABASE_URL o EXPO_PUBLIC_SUPABASE_ANON_KEY. Copia .env.example a .env y complétalas.",
  );
}

/**
 * Cliente único de Supabase para toda la app.
 * La sesión se guarda en AsyncStorage para que el usuario no tenga que
 * iniciar sesión cada vez que abre la app.
 */
// En web, si algún día se vuelve a renderizar en el servidor (Node), no existe `window`
// ni almacenamiento: ahí el cliente se crea sin sesión persistente para no reventar.
const enServidor = Platform.OS === "web" && typeof window === "undefined";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    ...(enServidor ? {} : { storage: AsyncStorage }),
    autoRefreshToken: !enServidor,
    persistSession: !enServidor,
    detectSessionInUrl: false,
  },
});
````

## File: src/shared/types/index.ts
````typescript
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
````

## File: src/app/modo-mostrador.tsx
````typescript
import Ionicons from "@expo/vector-icons/Ionicons";
import { useKeepAwake } from "expo-keep-awake";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { StatusBar } from "expo-status-bar";
import { useCallback } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BotonVozCentral } from "@/features/voz-mostrador/components/BotonVozCentral";
import { EntradaOrden } from "@/features/voz-mostrador/components/EntradaOrden";
import { ResumenOrden } from "@/features/voz-mostrador/components/ResumenOrden";
import { ESTADO_VISUAL, TEMA } from "@/features/voz-mostrador/components/temaMostrador";
import { useGrabadoraVoz } from "@/features/voz-mostrador/hooks/useGrabadoraVoz";
import { useOrdenVoz, type EstadoMostrador } from "@/features/voz-mostrador/hooks/useOrdenVoz";
import { useReconocimientoVoz } from "@/features/voz-mostrador/hooks/useReconocimientoVoz";
import type { AudioIA } from "@/shared/lib/ia";

/** Pantalla estrella: asistente de voz "Cuadra" para el mostrador. */
export default function ModoMostradorScreen() {
  // La pantalla nunca se apaga mientras está abierta. En web el navegador puede tardar
  // en activar el bloqueo; si se sale antes, no es un error.
  useKeepAwake(undefined, { suppressDeactivateWarnings: true });

  const orden = useOrdenVoz();
  const { procesar } = orden;

  const procesarTexto = useCallback((texto: string) => void procesar({ tipo: "texto", texto }), [procesar]);
  const procesarAudio = useCallback((audio: AudioIA) => void procesar({ tipo: "audio", audio }), [procesar]);

  // Voz híbrida: reconocimiento en vivo (development build o Chrome) si existe;
  // si no (Expo Go), se graba el audio y Gemini lo escucha.
  const reconocimiento = useReconocimientoVoz({ alTerminar: procesarTexto });
  const grabadora = useGrabadoraVoz({ alTerminar: procesarAudio });
  const voz = reconocimiento.disponible ? reconocimiento : grabadora;

  const estado: EstadoMostrador = voz.escuchando ? "escuchando" : orden.estado;
  const visual = ESTADO_VISUAL[estado];
  const ocupado = estado === "procesando" || estado === "escuchando";

  const alTocarBoton = () => {
    if (estado === "escuchando") {
      voz.detener();
      return;
    }
    Speech.stop(); // que el micrófono no escuche la respuesta anterior
    if (estado === "confirmando") {
      orden.nuevaOrden();
      if (!voz.disponible) return;
    }
    void voz.iniciar(); // si no hay micrófono, muestra el aviso para usar el texto
  };

  return (
    <SafeAreaView style={styles.pantalla}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.barra}>
          <Pressable onPress={() => router.back()} hitSlop={12} accessibilityRole="button" accessibilityLabel="Salir">
            <Ionicons name="close" size={28} color={TEMA.texto} />
          </Pressable>
          <Text style={styles.marca}>Cuadra</Text>
          <View style={styles.proveedor}>
            {orden.proveedor ? (
              <Text style={styles.proveedorTexto}>vía {orden.proveedor === "gemini" ? "Gemini" : "OpenRouter"}</Text>
            ) : null}
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <BotonVozCentral estado={estado} onPress={alTocarBoton} />
          <Text style={[styles.titulo, { color: visual.color }]}>{visual.titulo}</Text>
          <Text style={styles.ayuda}>
            {estado === "listo" && !voz.disponible ? "Micrófono no disponible aquí: escribe o toca un ejemplo" : visual.ayuda}
          </Text>

          {voz.escuchando && voz.parcial ? (
            <Text style={voz.motor === "grabacion" ? styles.ayuda : styles.transcripcion}>
              {voz.motor === "grabacion" ? voz.parcial : `“${voz.parcial}”`}
            </Text>
          ) : null}
          {!voz.escuchando && estado === "procesando" && !orden.textoOrden ? (
            <Text style={styles.ayuda}>Escuchando tu audio…</Text>
          ) : null}
          {!voz.escuchando && orden.textoOrden && estado !== "listo" ? (
            <Text style={styles.transcripcion}>“{orden.textoOrden}”</Text>
          ) : null}

          {voz.error ? <Text style={styles.error}>{voz.error}</Text> : null}
          {orden.error ? <Text style={styles.error}>{orden.error}</Text> : null}

          {orden.respuesta ? (
            <View style={styles.respuesta}>
              <Ionicons name="volume-high" size={18} color={TEMA.texto} />
              <Text style={styles.respuestaTexto}>{orden.respuesta}</Text>
            </View>
          ) : null}

          {orden.resultados.length > 0 ? (
            <ResumenOrden resultados={orden.resultados} deshaciendo={orden.deshaciendo} onDeshacer={orden.deshacer} />
          ) : null}
        </ScrollView>

        <View style={styles.pie}>
          <EntradaOrden deshabilitado={ocupado} onEnviar={procesarTexto} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: TEMA.fondo },
  flex: { flex: 1 },
  barra: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 8 },
  marca: { color: TEMA.texto, fontSize: 18, fontWeight: "800", letterSpacing: 1 },
  proveedor: { minWidth: 28, alignItems: "flex-end" },
  proveedorTexto: { color: TEMA.textoSuave, fontSize: 12 },
  contenido: { alignItems: "center", paddingHorizontal: 20, paddingBottom: 24, gap: 10 },
  titulo: { fontSize: 28, fontWeight: "800", textAlign: "center" },
  ayuda: { color: TEMA.textoSuave, fontSize: 15, textAlign: "center" },
  transcripcion: { color: TEMA.texto, fontSize: 18, fontStyle: "italic", textAlign: "center", marginTop: 4 },
  error: { color: TEMA.error, fontSize: 15, textAlign: "center" },
  respuesta: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: TEMA.superficie,
    borderRadius: 14,
    padding: 14,
    width: "100%",
    marginTop: 4,
  },
  respuestaTexto: { flex: 1, color: TEMA.texto, fontSize: 16, lineHeight: 22 },
  pie: { padding: 16, borderTopWidth: 1, borderTopColor: TEMA.borde, backgroundColor: TEMA.fondo },
});
````

## File: src/features/voz-mostrador/schemas/vozOrden.schema.ts
````typescript
import { z } from "zod";

/**
 * Operaciones que la IA puede extraer de una frase.
 * `abono` no existe como tipo en la tabla `movimientos`: se guarda como venta
 * "Abono de <cliente>" y además descuenta la deuda en `fiados`.
 */
export const tipoOperacionVozSchema = z.enum(["venta", "gasto", "fiado", "abono"]);

/**
 * La IA a veces devuelve números como texto ("1.25" o "1,25") o null.
 * null y "" se tratan como ausentes, para que apliquen los valores por defecto.
 */
function aNumero(valor: unknown): unknown {
  if (valor === null || valor === undefined || valor === "") return undefined;
  if (typeof valor === "string") return Number(valor.replace(",", "."));
  return valor;
}

/** Una operación extraída de la frase: "vendí 3 empanadas a 1.25". */
export const operacionVozSchema = z
  .object({
    tipo: tipoOperacionVozSchema,
    concepto: z.string().trim().min(1),
    producto_id: z.string().trim().min(1).nullish(),
    cantidad: z.preprocess(aNumero, z.number().positive().default(1)),
    precio_unitario: z.preprocess(aNumero, z.number().nonnegative()),
    total: z.preprocess(aNumero, z.number().nonnegative().optional()),
    cliente: z.string().trim().min(1).nullish(),
  })
  .superRefine((op, ctx) => {
    if ((op.tipo === "fiado" || op.tipo === "abono") && !op.cliente) {
      ctx.addIssue({ code: "custom", path: ["cliente"], message: `Un ${op.tipo} necesita el nombre del cliente` });
    }
  });

/** Respuesta completa de la IA para una orden de voz. Se valida antes de usarla. */
export const vozOrdenSchema = z.object({
  /** Lo que la IA escuchó, cuando la orden llega como audio. */
  transcripcion: z.string().trim().nullish(),
  operaciones: z.array(operacionVozSchema).default([]),
  respuesta_hablada: z.string().trim().min(1).max(400),
});

export type TipoOperacionVoz = z.infer<typeof tipoOperacionVozSchema>;
export type OperacionVoz = z.infer<typeof operacionVozSchema>;
export type VozOrden = z.infer<typeof vozOrdenSchema>;
````

## File: app.json
````json
{
  "expo": {
    "name": "CuadraIA",
    "slug": "CuadraIA",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "cuadraia",
    "userInterfaceStyle": "automatic",
    "ios": {
      "icon": "./assets/expo.icon"
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      "predictiveBackGestureEnabled": false
    },
    "web": {
      "output": "single",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#208AEF",
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 76
        }
      ],
      "expo-speech-recognition",
      [
        "expo-audio",
        {
          "microphonePermission": "CuadraIA usa el micrófono para registrar tus ventas por voz."
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
````

## File: package.json
````json
{
  "name": "cuadraia",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/ui": "~58.1.0",
    "@expo/vector-icons": "^15.0.2",
    "@hookform/resolvers": "^5.2.1",
    "@react-native-async-storage/async-storage": "2.2.0",
    "@supabase/supabase-js": "^2.57.0",
    "expo": "~58.1.1",
    "expo-audio": "~58.0.12",
    "expo-constants": "~58.0.16",
    "expo-device": "~58.0.5",
    "expo-file-system": "~58.0.16",
    "expo-font": "~58.0.12",
    "expo-glass-effect": "~58.0.6",
    "expo-image": "~58.0.19",
    "expo-keep-awake": "~58.0.4",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.34",
    "expo-speech": "~58.0.4",
    "expo-speech-recognition": "^58.2.0",
    "expo-splash-screen": "~58.0.15",
    "expo-status-bar": "~58.0.5",
    "expo-symbols": "~58.0.5",
    "expo-system-ui": "~58.0.7",
    "expo-web-browser": "~58.1.0",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-hook-form": "^7.62.0",
    "react-native": "0.88.1",
    "react-native-gesture-handler": "~3.3.0",
    "react-native-reanimated": "4.7.1",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.30.1",
    "react-native-url-polyfill": "^3.0.0",
    "react-native-web": "~0.21.4",
    "react-native-worklets": "0.13.0",
    "zod": "^4.1.5"
  },
  "devDependencies": {
    "@types/react": "~19.3.0",
    "typescript": "~6.0.3"
  },
  "scripts": {
    "dev": "expo start",
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint",
    "typecheck": "tsc --noEmit"
  },
  "private": true
}
````

## File: README.md
````markdown
# CuadraIA

Punto de venta y copiloto financiero activado por voz para microemprendedores.
App móvil con Expo (SDK 58) + React Native + TypeScript.

## Arrancar el proyecto

```bash
git clone https://github.com/Joseph14273/CuadraIA.git
cd CuadraIA
npm install
cp .env.example .env   # en Windows: copy .env.example .env
npm run dev
```

Escanea el QR con Expo Go (SDK 58) o abre un emulador desde la terminal de Expo.

Para instalar nuevas librerías usa siempre `npx expo install <paquete>`, así se instala la versión compatible con el SDK.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta el servidor de desarrollo (`expo start`) |
| `npm run android` / `npm run ios` / `npm run web` | Abre directo en esa plataforma |
| `npm run lint` | Lint con `expo lint` |
| `npm run typecheck` | Revisión de tipos con `tsc --noEmit` |

## Arquitectura (horizontal slicing)

```text
src/
├── app/          # Solo rutas (expo-router). Sin lógica de negocio.
├── features/     # Un dominio por carpeta, siempre con las mismas capas:
│   └── <feature>/
│       ├── schemas/     # zod: forma de los datos + tipos inferidos
│       ├── services/    # acceso a Supabase (validan con los schemas)
│       ├── components/  # UI propia del dominio
│       └── hooks/       # estado y lógica de UI del dominio
└── shared/       # Lo que usan varios features
    ├── lib/         # clientes (supabase.ts)
    ├── components/  # UI genérica
    └── types/       # re-exporta los tipos principales
```

Features actuales: `caja`, `inventario`, `fiados`, `voz-mostrador`.

Reglas:
- `src/app/` importa de `features/` y `shared/`, nunca al revés.
- Entre features solo se importan `services/` y `schemas/` (su API pública); nunca `components/` ni `hooks/` de otro feature. Lo común va en `shared/`.
- Usa el alias `@/` (apunta a `src/`): `import { supabase } from "@/shared/lib/supabase"`.

## Supabase

El cliente está en `src/shared/lib/supabase.ts`, guarda la sesión en AsyncStorage y lee
`EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY` desde `.env`.
Los services esperan las tablas `movimientos`, `productos` y `fiados` con columnas en
snake_case iguales a los campos de cada schema.
````
