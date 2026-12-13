import { TrendingDown, TrendingUp, Users, Wallet, type LucideIcon } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { formatearDinero } from "@/shared/lib/texto";

import type { KpisCaja } from "../services/kpis.service";
import { colors } from "@/shared/theme/colors";

type TarjetaKpiProps = {
  titulo: string;
  valor: number;
  detalle?: string;
  icono: LucideIcon;
  color: string;
  fondo: string;
};

function TarjetaKpi({ titulo, valor, detalle, icono: Icono, color, fondo }: TarjetaKpiProps) {
  return (
    <View style={styles.tarjeta}>
      <View style={[styles.icono, { backgroundColor: fondo }]}>
        <Icono size={18} color={color} />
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
        icono={TrendingUp}
        color={colors.successText}
        fondo={colors.successBg}
        detalle={kpis.productoEstrella ? `Más vendido: ${kpis.productoEstrella.nombre}` : undefined}
      />
      <TarjetaKpi titulo="Gastos" valor={kpis.gastos} icono={TrendingDown} color={colors.dangerText} fondo={colors.dangerBg} />
      <TarjetaKpi
        titulo="Ganancia neta"
        valor={kpis.gananciaNeta}
        icono={Wallet}
        color={gananciaPositiva ? colors.plomo : colors.dangerText}
        fondo={gananciaPositiva ? colors.surfacePlomo : colors.dangerBg}
        detalle="Ventas − gastos"
      />
      <TarjetaKpi
        titulo="Por cobrar"
        valor={kpis.porCobrar}
        icono={Users}
        color={colors.warningText}
        fondo={colors.warningBg}
        detalle={`Fiado en el periodo: ${formatearDinero(kpis.fiadoEnPeriodo)}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12, marginBottom: 12 },
  tarjeta: {
    width: "48.5%",
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icono: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  titulo: { fontSize: 13, color: colors.textMuted, fontWeight: "600" },
  valor: { fontSize: 24, fontWeight: "800" },
  detalle: { fontSize: 12, color: colors.textMuted },
});
