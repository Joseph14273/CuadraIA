import React, { useEffect } from 'react';
import {
  Modal,
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';
import { calculateUnitProfit, formatMoney } from '../../../shared/lib/formatters';
import {
  productoSchema,
  ProductoFormValues,
  ProductoParsedValues,
} from '../schemas/producto.schema';
import { AppText } from '../../../shared/components/AppText';
import { FormInput } from '../../../shared/components/FormInput';
import { ActionButton } from '../../../shared/components/ActionButton';

interface AddProductModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (values: ProductoParsedValues) => void;
}

export function AddProductModal({ visible, onClose, onSave }: AddProductModalProps) {
  const { control, handleSubmit, reset } = useForm<ProductoFormValues>({
    resolver: zodResolver(productoSchema),
    defaultValues: {
      nombre: '',
      precioVenta: '',
      costo: '',
      stock: '0',
      stockMinimo: '3',
    },
  });

  const watchedVenta = useWatch({ control, name: 'precioVenta' });
  const watchedCosto = useWatch({ control, name: 'costo' });

  const ventaNum = Number(String(watchedVenta ?? '').replace(',', '.')) || 0;
  const costoNum = Number(String(watchedCosto ?? '').replace(',', '.')) || 0;
  const { ganancia, porcentaje } = calculateUnitProfit(ventaNum, costoNum);
  const hasProfit = ganancia >= 0;

  useEffect(() => {
    if (!visible) {
      reset();
    }
  }, [visible, reset]);

  const submitForm = (data: ProductoFormValues) => {
    const parsed: ProductoParsedValues = {
      nombre: data.nombre.trim(),
      precioVenta: Number(data.precioVenta.replace(',', '.')),
      costo: Number(data.costo.replace(',', '.')),
      stock: Math.trunc(Number(data.stock.replace(',', '.'))),
      stockMinimo: Math.trunc(Number(data.stockMinimo.replace(',', '.'))),
    };
    onSave(parsed);
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={styles.sheet}>
          <View style={styles.header}>
            <AppText variant="title">Nuevo producto</AppText>
            <ActionButton label="Cerrar" variant="secondary" onPress={onClose} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <FormInput
              control={control}
              name="nombre"
              label="¿Cómo se llama?"
              placeholder="Ej. Arroz 1 kg o Azúcar"
              helperText="Así aparecerá en tu lista de la tienda."
            />

            <View style={styles.twoCols}>
              <View style={styles.col}>
                <FormInput
                  control={control}
                  name="precioVenta"
                  label="¿A cuánto lo vendes?"
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  helperText="Lo que te paga el cliente."
                />
              </View>
              <View style={styles.col}>
                <FormInput
                  control={control}
                  name="costo"
                  label="¿Cuánto te costó?"
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  helperText="Lo que pagaste tú."
                />
              </View>
            </View>

            <View
              style={[
                styles.profitBox,
                {
                  backgroundColor: hasProfit ? colors.successBg : colors.dangerBg,
                  borderColor: hasProfit ? colors.successBorder : colors.dangerBorder,
                },
              ]}
            >
              <AppText
                variant="body"
                bold
                tabular
                color={hasProfit ? colors.successText : colors.dangerText}
              >
                {hasProfit
                  ? `Ganas ${formatMoney(ganancia)} por cada uno (${porcentaje.toFixed(0)}%)`
                  : `Pierdes ${formatMoney(Math.abs(ganancia))} por cada uno`}
              </AppText>
            </View>

            <View style={styles.twoCols}>
              <View style={styles.col}>
                <FormInput
                  control={control}
                  name="stock"
                  label="¿Cuántos tienes hoy?"
                  placeholder="0"
                  keyboardType="number-pad"
                  helperText="Unidades disponibles."
                />
              </View>
              <View style={styles.col}>
                <FormInput
                  control={control}
                  name="stockMinimo"
                  label="¿Cuándo avisamos que hay poco?"
                  placeholder="3"
                  keyboardType="number-pad"
                  helperText="Te avisamos al llegar aquí."
                />
              </View>
            </View>

            <View style={styles.actions}>
              <ActionButton
                label="Listo, guardar"
                variant="primary"
                fullWidth
                onPress={handleSubmit(submitForm)}
              />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(43, 27, 20, 0.55)',
  },
  sheet: {
    maxHeight: '90%',
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg + 6,
    borderTopRightRadius: radius.lg + 6,
    padding: spacing.lg,
    borderTopWidth: 2,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  twoCols: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  col: {
    flex: 1,
  },
  profitBox: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    marginBottom: spacing.md,
  },
  actions: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
});