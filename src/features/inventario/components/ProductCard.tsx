import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';
import { ProductoItem } from '../../../shared/types/ui.types';
import { formatMoney } from '../../../shared/lib/formatters';
import { getStockEstado, getStockLabel } from '../services/productos.service';
import { AppText } from '../../../shared/components/AppText';
import { StepperControl } from '../../../shared/components/StepperControl';

interface ProductCardProps {
  item: ProductoItem;
  onChangeStock: (id: string, delta: number) => void;
}

export function ProductCard({ item, onChangeStock }: ProductCardProps) {
  const estado = getStockEstado(item.stock, item.stockMinimo);
  const badgeText = getStockLabel(item.stock, item.stockMinimo);

  const badgeStyle =
    estado === 'agotado'
      ? { bg: colors.dangerBg, border: colors.dangerBorder, text: colors.dangerText }
      : estado === 'bajo'
      ? { bg: colors.warningBg, border: colors.warningBorder, text: colors.warningText }
      : { bg: colors.successBg, border: colors.successBorder, text: colors.successText };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <AppText variant="subtitle" bold numberOfLines={2}>
            {item.nombre}
          </AppText>
          <View
            style={[
              styles.badge,
              { backgroundColor: badgeStyle.bg, borderColor: badgeStyle.border },
            ]}
          >
            <AppText variant="caption" bold color={badgeStyle.text}>
              {badgeText}
            </AppText>
          </View>
        </View>

        <AppText variant="price" tabular color={colors.espresso}>
          {formatMoney(item.precioVenta)}
        </AppText>
      </View>

      <View style={styles.footerRow}>
        <AppText variant="caption" color={colors.textSecondary} tabular>
          Te costó: {formatMoney(item.costo)}
        </AppText>

        <StepperControl
          value={item.stock}
          onDecrement={() => onChangeStock(item.id, -1)}
          onIncrement={() => onChangeStock(item.id, 1)}
          decrementLabel="- 1"
          incrementLabel="+ 1"
          min={0}
        />
      </View>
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
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  infoCol: {
    flex: 1,
    gap: spacing.xs,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  footerRow: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});