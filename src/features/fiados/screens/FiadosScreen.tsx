import React, { useMemo, useState } from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { hitTargets, radius, spacing } from '../../../shared/theme/spacing';
import { FiadoItem, FiadosFiltro } from '../../../shared/types/ui.types';
import { formatMoney } from '../../../shared/lib/formatters';
import { INITIAL_FIADOS } from '../services/fiados.service';
import { AppText } from '../../../shared/components/AppText';
import { ActionButton } from '../../../shared/components/ActionButton';
import { FiadoCard } from '../components/FiadoCard';
import { AbonoModal } from '../components/AbonoModal';

export function FiadosScreen() {
  const [fiados, setFiados] = useState<FiadoItem[]>(INITIAL_FIADOS);
  const [search, setSearch] = useState('');
  const [filtro, setFiltro] = useState<FiadosFiltro>('pendientes');
  const [selectedFiado, setSelectedFiado] = useState<FiadoItem | null>(null);

  const totalPorCobrar = useMemo(
    () => fiados.reduce((acc, item) => acc + item.montoPendiente, 0),
    [fiados]
  );

  const pendientesCount = useMemo(
    () => fiados.filter((item) => item.montoPendiente > 0).length,
    [fiados]
  );

  const filteredFiados = useMemo(() => {
    return fiados.filter((item) => {
      const matchesName = item.cliente.toLowerCase().includes(search.trim().toLowerCase());
      if (!matchesName) return false;
      if (filtro === 'pendientes') return item.montoPendiente > 0;
      return item.montoPendiente === 0;
    });
  }, [fiados, search, filtro]);

  const handleConfirmAbono = (fiadoId: string, monto: number) => {
    setFiados((prev) =>
      prev.map((item) => {
        if (item.id !== fiadoId) return item;
        const restante = Math.max(0, Number((item.montoPendiente - monto).toFixed(2)));
        return {
          ...item,
          montoPendiente: restante,
          fechaTexto: restante === 0 ? 'Pagado hoy' : 'Abonó hoy',
        };
      })
    );
  };

  const handleLiquidar = (fiadoId: string) => {
    setFiados((prev) =>
      prev.map((item) =>
        item.id === fiadoId
          ? { ...item, montoPendiente: 0, fechaTexto: 'Pagado hoy' }
          : item
      )
    );
  };

  return (
    <View style={styles.container}>
      <AppText variant="title" style={styles.title}>
        Quién me debe
      </AppText>

      <View style={styles.summaryCard}>
        <AppText variant="caption" color={colors.border}>
          TE DEBEN EN TOTAL
        </AppText>
        <AppText variant="title" tabular color={colors.onDark} style={styles.totalAmount}>
          {formatMoney(totalPorCobrar)}
        </AppText>
        <AppText variant="caption" color={colors.border} tabular>
          {pendientesCount} personas pendientes
        </AppText>
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar a una persona..."
        placeholderTextColor={colors.textMuted}
        style={styles.searchInput}
      />

      <View style={styles.filterRow}>
        <ActionButton
          label="Falta pagar"
          variant={filtro === 'pendientes' ? 'primary' : 'outline'}
          onPress={() => setFiltro('pendientes')}
          style={styles.flex1}
        />
        <ActionButton
          label="Ya pagaron"
          variant={filtro === 'pagados' ? 'primary' : 'outline'}
          onPress={() => setFiltro('pagados')}
          style={styles.flex1}
        />
      </View>

      <FlatList
        data={filteredFiados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FiadoCard
            item={item}
            onAbonarPress={(target) => setSelectedFiado(target)}
            onLiquidarPress={handleLiquidar}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <AppText variant="subtitle">Nada por aquí</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              No hay registros en este filtro.
            </AppText>
          </View>
        }
      />

      <AbonoModal
        visible={Boolean(selectedFiado)}
        fiado={selectedFiado}
        onClose={() => setSelectedFiado(null)}
        onConfirmAbono={handleConfirmAbono}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
  },
  title: {
    marginBottom: spacing.md,
  },
  summaryCard: {
    backgroundColor: colors.espressoDark,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  totalAmount: {
    fontSize: 34,
    lineHeight: 40,
    marginVertical: 4,
  },
  searchInput: {
    minHeight: hitTargets.inputHeight,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 17,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  flex1: {
    flex: 1,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
});