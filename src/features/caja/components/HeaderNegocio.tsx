import { CalendarDays, Moon, Sun, Sunset, type LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/shared/theme/colors";
import { fontSizes, radius, spacing } from "@/shared/theme/spacing";

import { ETIQUETAS_PERIODO, type Periodo } from "../services/kpis.service";

const PERIODOS: Periodo[] = ["hoy", "semana", "mes"];

/** Saludo e ícono según la hora del día. */
function momentoDelDia(hora: number): { saludo: string; Icono: LucideIcon } {
  if (hora < 12) return { saludo: "Buenos días", Icono: Sun };
  if (hora < 19) return { saludo: "Buenas tardes", Icono: Sunset };
  return { saludo: "Buenas noches", Icono: Moon };
}

/** "Mi tienda" → "MT" */
function iniciales(nombre: string): string {
  const palabras = nombre.trim().split(/\s+/).filter(Boolean);
  return palabras
    .slice(0, 2)
    .map((p) => p.charAt(0).toLocaleUpperCase("es"))
    .join("");
}

/** "domingo, 13 de diciembre" → "Domingo, 13 de diciembre" (solo la primera letra). */
function fechaLarga(fecha: Date): string {
  const texto = fecha.toLocaleDateString("es-EC", { weekday: "long", day: "numeric", month: "long" });
  return texto.charAt(0).toLocaleUpperCase("es") + texto.slice(1);
}

type Props = {
  nombreNegocio: string;
  periodo: Periodo;
  onCambiarPeriodo: (periodo: Periodo) => void;
};

export function HeaderNegocio({ nombreNegocio, periodo, onCambiarPeriodo }: Props) {
  const ahora = new Date();
  const { saludo, Icono } = momentoDelDia(ahora.getHours());

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <View style={styles.filaSuperior}>
          <View style={styles.textos}>
            <View style={styles.filaSaludo}>
              <Icono size={16} color={colors.border} />
              <Text style={styles.saludo}>{saludo}</Text>
            </View>
            <Text style={styles.negocio} numberOfLines={1} adjustsFontSizeToFit>
              {nombreNegocio}
            </Text>
          </View>
          <View style={styles.avatar} accessibilityElementsHidden importantForAccessibility="no">
            <Text style={styles.avatarTexto}>{iniciales(nombreNegocio)}</Text>
          </View>
        </View>

        <View style={styles.fecha}>
          <CalendarDays size={15} color={colors.onDark} />
          <Text style={styles.fechaTexto}>{fechaLarga(ahora)}</Text>
        </View>
      </View>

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

const TAMANO_AVATAR = 52;

const styles = StyleSheet.create({
  contenedor: { gap: spacing.md, marginBottom: spacing.md },
  tarjeta: {
    backgroundColor: colors.espresso,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: colors.espressoDark,
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  filaSuperior: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  textos: { flex: 1, gap: 4 },
  filaSaludo: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  saludo: {
    fontSize: fontSizes.caption,
    fontWeight: "700",
    color: colors.border,
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  negocio: { fontSize: fontSizes.title, fontWeight: "800", color: colors.onDark, letterSpacing: -0.3 },
  avatar: {
    width: TAMANO_AVATAR,
    height: TAMANO_AVATAR,
    borderRadius: TAMANO_AVATAR / 2,
    backgroundColor: colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.canela,
  },
  avatarTexto: { fontSize: fontSizes.subtitle, fontWeight: "800", color: colors.espresso },
  fecha: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.espressoDark,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  fechaTexto: { fontSize: fontSizes.caption, fontWeight: "600", color: colors.onDark },
  filtros: {
    flexDirection: "row",
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    padding: 4,
  },
  filtro: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.sm, alignItems: "center" },
  filtroActivo: { backgroundColor: colors.espresso },
  filtroTexto: { fontSize: fontSizes.caption, fontWeight: "600", color: colors.textSecondary },
  filtroTextoActivo: { color: colors.onDark },
});
