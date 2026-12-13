import React, { useEffect } from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';
import { FiadoItem } from '../../../shared/types/ui.types';
import { formatMoney } from '../../../shared/lib/formatters';
import { abonoSchema, AbonoFormValues } from '../schemas/fiado.schema';
import { AppText } from '../../../shared/components/AppText';
import { FormInput } from '../../../shared/components/FormInput';
import { ActionButton } from '../../../shared/components/ActionButton';

interface AbonoModalProps {
  visible: boolean;
  fiado: FiadoItem | null;
  onClose: () => void;
  onConfirmAbono: (fiadoId: string, monto: number) => void;
}

export function AbonoModal({
  visible,
  fiado,
  onClose,
  onConfirmAbono,
}: AbonoModalProps) {
  const { control, handleSubmit, setValue, reset } = useForm<AbonoFormValues>({
    resolver: zodResolver(abonoSchema),
    defaultValues: {
      monto: '',
    },
  });

  useEffect(() => {
    if (!visible) {
      reset();
    }
  }, [visible, reset]);

  if (!fiado) return null;

  const setQuickAmount = (amount: number) => {
    const capped = Math.min(amount, fiado.montoPendiente);
    setValue('monto', capped.toFixed(2), {
      shouldValidate: true,
    });
  };

  const onSubmit = (data: AbonoFormValues) => {
    const numericMonto = Number(data.monto.replace(',', '.'));
    const montoFinal = Math.min(numericMonto, fiado.montoPendiente);
    onConfirmAbono(fiado.id, montoFinal);
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <AppText variant="title">Anotar abono</AppText>
          <AppText variant="body" color={colors.textSecondary} style={styles.subtitle}>
            {fiado.cliente} · Debe {formatMoney(fiado.montoPendiente)}
          </AppText>

          <View style={styles.quickRow}>
            {[1, 2, 5].map((val) => (
              <ActionButton
                key={val}
                label={`$${val}`}
                variant="secondary"
                onPress={() => setQuickAmount(val)}
                style={styles.quickBtn}
              />
            ))}
            <ActionButton
              label="Todo"
              variant="warning"
              onPress={() => setQuickAmount(fiado.montoPendiente)}
              style={styles.quickBtn}
            />
          </View>

          <FormInput
            control={control}
            name="monto"
            label="¿Cuánto pagó hoy?"
            placeholder="0.00"
            keyboardType="decimal-pad"
          />

          <View style={styles.footerRow}>
            <ActionButton
              label="Cancelar"
              variant="outline"
              onPress={onClose}
              style={styles.flex1}
            />
            <ActionButton
              label="Guardar pago"
              variant="primary"
              onPress={handleSubmit(onSubmit)}
              style={styles.flex1}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.md,
    backgroundColor: 'rgba(43, 27, 20, 0.55)',
  },
  box: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: spacing.md,
  },
  quickRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  quickBtn: {
    flex: 1,
  },
  footerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  flex1: {
    flex: 1,
  },
});