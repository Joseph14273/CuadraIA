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
