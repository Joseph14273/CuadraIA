import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';
import { FiadoItem } from '../../../shared/types/ui.types';
import { formatMoney } from '../../../shared/lib/formatters';
import { AppText } from '../../../shared/components/AppText';
import { ActionButton } from '../../../shared/components/ActionButton';

interface FiadoCardProps {
  item: FiadoItem;
  onAbonarPress: (item: FiadoItem) => void;
  onLiquidarPress: (id: string) => void;
}

export function FiadoCard({ item, onAbonarPress, onLiquidarPress }: FiadoCardProps) {
  const tieneDeuda = item.montoPendiente > 0;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <AppText variant="subtitle" bold>
            {item.cliente}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {item.detalle} · {item.fechaTexto}
          </AppText>
        </View>

        <View style={styles.amountBox}>
          <AppText variant="caption" color={colors.textSecondary}>
            {tieneDeuda ? 'Debe' : 'Al día'}
          </AppText>
          <AppText
            variant="price"
            tabular
            color={tieneDeuda ? colors.espresso : colors.successText}
          >
            {formatMoney(item.montoPendiente)}
          </AppText>
        </View>
      </View>

      {tieneDeuda && (
        <View style={styles.actionsRow}>
          <ActionButton
            label="Abonar algo"
            variant="outline"
            onPress={() => onAbonarPress(item)}
            style={styles.flex1}
          />
          <ActionButton
            label="¡Ya pagó todo!"
            variant="success"
            onPress={() => onLiquidarPress(item.id)}
            style={styles.flex1}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoCol: {
    flex: 1,
    gap: 4,
  },
  amountBox: {
    alignItems: 'flex-end',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  flex1: {
    flex: 1,
  },
});