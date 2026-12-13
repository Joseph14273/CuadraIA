import React, { useEffect } from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';
import { MovimientoTipo } from '../../../shared/types/ui.types';
import { formatMoney } from '../../../shared/lib/formatters';
import { AppText } from '../../../shared/components/AppText';
import { FormInput } from '../../../shared/components/FormInput';
import { ActionButton } from '../../../shared/components/ActionButton';
import { StepperControl } from '../../../shared/components/StepperControl';

const movimientoSchema = z
  .object({
    tipo: z.enum(['venta', 'gasto', 'fiado']),
    concepto: z.string().trim().min(2, 'Escribe qué vendiste o gastaste'),
    cantidad: z.number().int().min(1, 'Mínimo 1'),
    precioUnitario: z
      .string({ error: 'Escribe el precio' })
      .trim()
      .min(1, 'Escribe el precio')
      .refine(
        (val) => {
          const num = Number(val.replace(',', '.'));
          return Number.isFinite(num) && num > 0;
        },
        { message: 'Debe ser mayor a $0.00' }
      ),
    cliente: z.string().trim().optional(),
  })
  .refine(
    (data) => data.tipo !== 'fiado' || Boolean(data.cliente && data.cliente.length >= 2),
    {
      message: 'Escribe el nombre de la persona a la que fiaste',
      path: ['cliente'],
    }
  );

type MovimientoFormValues = z.infer<typeof movimientoSchema>;

export interface MovimientoParsedResult {
  tipo: MovimientoTipo;
  concepto: string;
  cantidad: number;
  precioUnitario: number;
  cliente?: string;
  total: number;
}

interface MovimientoModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: MovimientoParsedResult) => void;
}

export function MovimientoModal({ visible, onClose, onSave }: MovimientoModalProps) {
  const { control, handleSubmit, setValue, reset } = useForm<MovimientoFormValues>({
    resolver: zodResolver(movimientoSchema),
    defaultValues: {
      tipo: 'venta',
      concepto: '',
      cantidad: 1,
      precioUnitario: '',
      cliente: '',
    },
  });

  const tipo = useWatch({ control, name: 'tipo' });
  const cantidad = useWatch({ control, name: 'cantidad' }) || 1;
  const precioRaw = useWatch({ control, name: 'precioUnitario' });
  const precioNum = Number(String(precioRaw ?? '').replace(',', '.')) || 0;
  const total = cantidad * precioNum;

  useEffect(() => {
    if (!visible) reset();
  }, [visible, reset]);

  const handleSelectTipo = (nextTipo: MovimientoTipo) => {
    setValue('tipo', nextTipo, { shouldValidate: true });
  };

  const submitForm = (data: MovimientoFormValues) => {
    const parsedPrecio = Number(data.precioUnitario.replace(',', '.'));
    onSave({
      tipo: data.tipo,
      concepto: data.concepto.trim(),
      cantidad: data.cantidad,
      precioUnitario: parsedPrecio,
      cliente: data.cliente?.trim() || undefined,
      total: data.cantidad * parsedPrecio,
    });
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <AppText variant="title">Anotar en la cuadra</AppText>
            <ActionButton label="Cerrar" variant="secondary" onPress={onClose} />
          </View>

          <View style={styles.typeRow}>
            <ActionButton
              label="Vendí"
              variant={tipo === 'venta' ? 'success' : 'outline'}
              onPress={() => handleSelectTipo('venta')}
              style={styles.flex1}
            />
            <ActionButton
              label="Gasté"
              variant={tipo === 'gasto' ? 'warning' : 'outline'}
              onPress={() => handleSelectTipo('gasto')}
              style={styles.flex1}
            />
            <ActionButton
              label="Fié"
              variant={tipo === 'fiado' ? 'primary' : 'outline'}
              onPress={() => handleSelectTipo('fiado')}
              style={styles.flex1}
            />
          </View>

          <FormInput
            control={control}
            name="concepto"
            label="¿Qué vendiste o gastaste?"
            placeholder="Ej. Arroz, pan, funda de basura..."
          />

          {tipo === 'fiado' && (
            <FormInput
              control={control}
              name="cliente"
              label="¿A quién le fiaste?"
              placeholder="Ej. Doña María"
            />
          )}

          <View style={styles.qtyRow}>
            <AppText variant="body" bold>
              ¿Cuántos?
            </AppText>
            <StepperControl
              value={cantidad}
              min={1}
              onDecrement={() => setValue('cantidad', Math.max(1, cantidad - 1))}
              onIncrement={() => setValue('cantidad', cantidad + 1)}
            />
          </View>

          <FormInput
            control={control}
            name="precioUnitario"
            label="¿A cuánto cada uno?"
            placeholder="0.00"
            keyboardType="decimal-pad"
          />

          <View style={styles.totalBox}>
            <AppText variant="body" bold>
              Total
            </AppText>
            <AppText variant="price" tabular>
              {formatMoney(total)}
            </AppText>
          </View>

          <ActionButton
            label="Guardar"
            variant="primary"
            fullWidth
            onPress={handleSubmit(submitForm)}
          />
        </View>
      </View>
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
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg + 6,
    borderTopRightRadius: radius.lg + 6,
    padding: spacing.lg,
    borderTopWidth: 2,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  typeRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  flex1: {
    flex: 1,
  },
});