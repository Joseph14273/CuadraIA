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
- Files matching these patterns are excluded: package-lock.json, assets/*, .expo/*, repomix.md
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# User Provided Header
CuadraIA - Integrantes: Mateo Coello y José Mogrovejo

# Directory Structure
````
assets/
  expo.icon/
    Assets/
      expo-symbol 2.svg
      grid.png
    icon.json
  images/
    android-icon-background.png
    android-icon-foreground.png
    android-icon-monochrome.png
    favicon.png
    icon.png
    splash-icon.png
src/
  app/
    (tabs)/
      _layout.tsx
      fiados.tsx
      index.tsx
      inventario.tsx
    _layout.tsx
    index.tsx
    modo-mostrador.tsx
  features/
    caja/
      components/
        .gitkeep
        MovimientoModal.tsx
      hooks/
        .gitkeep
      schemas/
        movimiento.schema.ts
      services/
        movimientos.service.ts
    fiados/
      components/
        .gitkeep
        AbonoModal.tsx
        FiadoCard.tsx
      hooks/
        .gitkeep
      schemas/
        fiado.schema.ts
      screens/
        FiadosScreen.tsx
      services/
        fiados.service.ts
    inventario/
      components/
        .gitkeep
        AddProductModal.tsx
        ProductCard.tsx
      hooks/
        .gitkeep
      schemas/
        producto.schema.ts
      screens/
        InventarioScreen.tsx
      services/
        productos.service.ts
    voz-mostrador/
      components/
        .gitkeep
      hooks/
        .gitkeep
      schemas/
        vozOrden.schema.ts
      services/
        .gitkeep
  shared/
    components/
      .gitkeep
      ActionButton.tsx
      AppText.tsx
      FormInput.tsx
      StepperControl.tsx
    lib/
      formatters.ts
      supabase.ts
    theme/
      colors.ts
      spacing.ts
    types/
      index.ts
      ui.types.ts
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

## File: assets/expo.icon/Assets/expo-symbol 2.svg
````xml
<svg width="652" height="606" viewBox="0 0 652 606" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M353.554 0H298.446C273.006 0 249.684 14.6347 237.962 37.9539L4.37994 502.646C-1.04325 513.435 -1.45067 526.178 3.2716 537.313L22.6123 582.918C34.6475 611.297 72.5404 614.156 88.4414 587.885L309.863 222.063C313.34 216.317 319.439 212.826 326 212.826C332.561 212.826 338.659 216.317 342.137 222.063L563.559 587.885C579.46 614.156 617.352 611.297 629.388 582.918L648.728 537.313C653.451 526.178 653.043 513.435 647.62 502.646L414.038 37.9539C402.316 14.6347 378.994 0 353.554 0Z" fill="white"/>
</svg>
````

## File: assets/expo.icon/icon.json
````json
{
  "fill" : {
    "automatic-gradient" : "extended-srgb:0.00000,0.47843,1.00000,1.00000"
  },
  "groups" : [
    {
      "layers" : [
        {
          "image-name" : "expo-symbol 2.svg",
          "name" : "expo-symbol 2",
          "position" : {
            "scale" : 1,
            "translation-in-points" : [
              1.1008400065293245e-05,
              -16.046875
            ]
          }
        },
        {
          "image-name" : "grid.png",
          "name" : "grid"
        }
      ],
      "shadow" : {
        "kind" : "neutral",
        "opacity" : 0.5
      },
      "translucency" : {
        "enabled" : true,
        "value" : 0.5
      }
    }
  ],
  "supported-platforms" : {
    "circles" : [
      "watchOS"
    ],
    "squares" : "shared"
  }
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

## File: src/features/caja/components/.gitkeep
````

````

## File: src/features/caja/components/MovimientoModal.tsx
````typescript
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
````

## File: src/features/caja/hooks/.gitkeep
````

````

## File: src/features/fiados/components/.gitkeep
````

````

## File: src/features/fiados/components/AbonoModal.tsx
````typescript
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
````

## File: src/features/fiados/components/FiadoCard.tsx
````typescript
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
````

## File: src/features/fiados/hooks/.gitkeep
````

````

## File: src/features/fiados/screens/FiadosScreen.tsx
````typescript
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
````

## File: src/features/inventario/components/.gitkeep
````

````

## File: src/features/inventario/components/AddProductModal.tsx
````typescript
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
````

## File: src/features/inventario/components/ProductCard.tsx
````typescript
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
````

## File: src/features/inventario/hooks/.gitkeep
````

````

## File: src/features/inventario/screens/InventarioScreen.tsx
````typescript
import React, { useMemo, useState } from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
import { colors } from '../../../shared/theme/colors';
import { hitTargets, radius, spacing } from '../../../shared/theme/spacing';
import { InventarioFiltro, ProductoItem } from '../../../shared/types/ui.types';
import { getStockEstado, INITIAL_PRODUCTOS } from '../services/productos.service';
import { ProductoParsedValues } from '../schemas/producto.schema';
import { AppText } from '../../../shared/components/AppText';
import { ActionButton } from '../../../shared/components/ActionButton';
import { ProductCard } from '../components/ProductCard';
import { AddProductModal } from '../components/AddProductModal';

export function InventarioScreen() {
  const [productos, setProductos] = useState<ProductoItem[]>(INITIAL_PRODUCTOS);
  const [search, setSearch] = useState('');
  const [filtro, setFiltro] = useState<InventarioFiltro>('todos');
  const [modalVisible, setModalVisible] = useState(false);

  const lowStockCount = useMemo(
    () =>
      productos.filter((p) => {
        const estado = getStockEstado(p.stock, p.stockMinimo);
        return estado === 'bajo' || estado === 'agotado';
      }).length,
    [productos]
  );

  const filteredProductos = useMemo(() => {
    return productos.filter((p) => {
      const matchesQuery = p.nombre.toLowerCase().includes(search.trim().toLowerCase());
      if (!matchesQuery) return false;
      if (filtro === 'por_agotarse') {
        const estado = getStockEstado(p.stock, p.stockMinimo);
        return estado === 'bajo' || estado === 'agotado';
      }
      return true;
    });
  }, [productos, search, filtro]);

  const handleChangeStock = (id: string, delta: number) => {
    setProductos((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStock = Math.max(0, item.stock + delta);
        return { ...item, stock: nextStock };
      })
    );
  };

  const handleAddProducto = (values: ProductoParsedValues) => {
    const newItem: ProductoItem = {
      id: String(Date.now()),
      nombre: values.nombre,
      precioVenta: values.precioVenta,
      costo: values.costo,
      stock: values.stock,
      stockMinimo: values.stockMinimo,
    };
    setProductos((prev) => [newItem, ...prev]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topHeader}>
        <View>
          <AppText variant="caption" bold color={colors.canela}>
            CUADRAIA · MI TIENDA
          </AppText>
          <AppText variant="title">Mis Productos</AppText>
          <AppText variant="caption" color={colors.textSecondary} tabular>
            {productos.length} productos · {lowStockCount} por agotarse
          </AppText>
        </View>

        <ActionButton
          label="+ Nuevo"
          variant="primary"
          onPress={() => setModalVisible(true)}
        />
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="¿Qué producto buscas?"
        placeholderTextColor={colors.textMuted}
        style={styles.searchInput}
      />

      <View style={styles.filterRow}>
        <ActionButton
          label={`Todos (${productos.length})`}
          variant={filtro === 'todos' ? 'primary' : 'outline'}
          onPress={() => setFiltro('todos')}
          style={styles.filterBtn}
        />
        <ActionButton
          label={`Por agotarse (${lowStockCount})`}
          variant={filtro === 'por_agotarse' ? 'warning' : 'outline'}
          onPress={() => setFiltro('por_agotarse')}
          style={styles.filterBtn}
        />
      </View>

      {lowStockCount > 0 && filtro === 'todos' && (
        <View style={styles.alertBanner}>
          <AppText variant="body" bold color={colors.warningText} style={styles.flex1}>
            ¡Ojo! Se están acabando {lowStockCount} cosas.
          </AppText>
          <ActionButton
            label="Ver cuáles"
            variant="warning"
            onPress={() => setFiltro('por_agotarse')}
          />
        </View>
      )}

      <FlatList
        data={filteredProductos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard item={item} onChangeStock={handleChangeStock} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <AppText variant="subtitle">No hay productos aquí</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Prueba buscando con otro nombre o agrega un producto nuevo.
            </AppText>
          </View>
        }
      />

      <AddProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleAddProducto}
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
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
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
  filterBtn: {
    flex: 1,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    backgroundColor: colors.warningBg,
    borderWidth: 1.5,
    borderColor: colors.warningBorder,
    borderRadius: radius.md,
    padding: spacing.sm,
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
    marginTop: spacing.md,
  },
});
````

## File: src/features/voz-mostrador/components/.gitkeep
````

````

## File: src/features/voz-mostrador/hooks/.gitkeep
````

````

## File: src/features/voz-mostrador/services/.gitkeep
````

````

## File: src/shared/components/.gitkeep
````

````

## File: src/shared/components/ActionButton.tsx
````typescript
import React from 'react';
import { Pressable, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { hitTargets, radius, spacing } from '../theme/spacing';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'success' | 'warning';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function ActionButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}: ActionButtonProps) {
  const isInactive = disabled || loading;

  const paletteMap: Record<
    ButtonVariant,
    { bg: string; border: string; text: string }
  > = {
    primary: {
      bg: colors.espressoDark,
      border: colors.espressoDark,
      text: colors.onDark,
    },
    secondary: {
      bg: colors.surfacePlomo,
      border: colors.borderPlomo,
      text: colors.textPrimary,
    },
    outline: {
      bg: colors.surface,
      border: colors.borderPlomo,
      text: colors.textPrimary,
    },
    success: {
      bg: colors.successBg,
      border: colors.successBorder,
      text: colors.successText,
    },
    warning: {
      bg: colors.warningBg,
      border: colors.warningBorder,
      text: colors.warningText,
    },
  };

  const current = paletteMap[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={isInactive}
      style={({ pressed }) => [
        styles.button,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: current.bg,
          borderColor: current.border,
          opacity: isInactive ? 0.5 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={current.text} />
      ) : (
        <AppText variant="body" bold color={current.text} numberOfLines={1}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: hitTargets.minTouch,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
});
````

## File: src/shared/components/AppText.tsx
````typescript
import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { fontSizes } from '../theme/spacing';

type TextVariant = 'title' | 'subtitle' | 'body' | 'caption' | 'price';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  bold?: boolean;
  tabular?: boolean;
}

export function AppText({
  variant = 'body',
  color = colors.textPrimary,
  bold = false,
  tabular = false,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        bold && styles.bold,
        tabular && styles.tabular,
        { color },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontWeight: '400',
  },
  title: {
    fontSize: fontSizes.title,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: fontSizes.subtitle,
    lineHeight: 26,
    fontWeight: '600',
  },
  body: {
    fontSize: fontSizes.body,
    lineHeight: 24,
  },
  caption: {
    fontSize: fontSizes.caption,
    lineHeight: 20,
  },
  price: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
  },
  bold: {
    fontWeight: '700',
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
});
````

## File: src/shared/components/FormInput.tsx
````typescript
import React from 'react';
import { View, TextInput, TextInputProps, StyleSheet } from 'react-native';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { colors } from '../theme/colors';
import { hitTargets, radius, spacing } from '../theme/spacing';
import { AppText } from './AppText';

interface FormInputProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  helperText?: string;
}

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  helperText,
  style,
  ...inputProps
}: FormInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={styles.wrapper}>
          <AppText variant="body" bold style={styles.label}>
            {label}
          </AppText>

          <TextInput
            value={value === undefined || value === null ? '' : String(value)}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholderTextColor={colors.textMuted}
            style={[
              styles.input,
              error && styles.inputError,
              style,
            ]}
            {...inputProps}
          />

          {error ? (
            <View style={styles.errorBox}>
              <AppText variant="caption" bold color={colors.dangerText}>
                {error.message}
              </AppText>
            </View>
          ) : helperText ? (
            <AppText variant="caption" color={colors.textSecondary} style={styles.helper}>
              {helperText}
            </AppText>
          ) : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    marginBottom: spacing.xs,
  },
  input: {
    minHeight: hitTargets.inputHeight,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 18,
    color: colors.textPrimary,
  },
  inputError: {
    borderColor: colors.dangerBorder,
    backgroundColor: colors.dangerBg,
  },
  helper: {
    marginTop: 4,
  },
  errorBox: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.dangerBg,
  },
});
````

## File: src/shared/components/StepperControl.tsx
````typescript
import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { hitTargets, radius, spacing } from '../theme/spacing';
import { AppText } from './AppText';

interface StepperControlProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  decrementLabel?: string;
  incrementLabel?: string;
  min?: number;
}

export function StepperControl({
  value,
  onDecrement,
  onIncrement,
  decrementLabel = '- 1',
  incrementLabel = '+ 1',
  min = 0,
}: StepperControlProps) {
  const canDecrement = value > min;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onDecrement}
        disabled={!canDecrement}
        style={({ pressed }) => [
          styles.btn,
          styles.minusBtn,
          { opacity: !canDecrement ? 0.4 : pressed ? 0.8 : 1 },
        ]}
      >
        <AppText variant="body" bold color={colors.textPrimary} tabular>
          {decrementLabel}
        </AppText>
      </Pressable>

      <AppText variant="subtitle" bold tabular style={styles.valueText}>
        {value}
      </AppText>

      <Pressable
        onPress={onIncrement}
        style={({ pressed }) => [
          styles.btn,
          styles.plusBtn,
          { opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <AppText variant="body" bold color={colors.onDark} tabular>
          {incrementLabel}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  btn: {
    minWidth: hitTargets.stepperButton + 12,
    height: hitTargets.stepperButton,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minusBtn: {
    backgroundColor: colors.surfacePlomo,
    borderColor: colors.borderPlomo,
  },
  plusBtn: {
    backgroundColor: colors.espresso,
    borderColor: colors.espresso,
  },
  valueText: {
    minWidth: 32,
    textAlign: 'center',
  },
});
````

## File: src/shared/lib/formatters.ts
````typescript
export function formatMoney(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `$${safe.toFixed(2)}`;
}

export function calculateUnitProfit(precioVenta: number, costo: number): {
  ganancia: number;
  porcentaje: number;
} {
  const venta = Number.isFinite(precioVenta) ? precioVenta : 0;
  const cost = Number.isFinite(costo) ? costo : 0;
  const ganancia = venta - cost;
  const porcentaje = cost > 0 ? (ganancia / cost) * 100 : venta > 0 ? 100 : 0;
  return { ganancia, porcentaje };
}
````

## File: src/shared/theme/colors.ts
````typescript
export const colors = {
  // Base cálida y editorial (café espresso + crema + gris plomo)
  background: '#F3E7D6',
  surface: '#FBF7F0',
  surfaceElevated: '#EFE2CF',
  surfacePlomo: '#E5E3DF',

  // Tipografía y bordes
  textPrimary: '#2B1B14',
  textSecondary: '#383A3E',
  textMuted: '#6E7075',
  border: '#C9B19C',
  borderPlomo: '#9A9CA0',
  divider: '#DFD2C1',

  // Acciones principales
  espressoDark: '#2B1B14',
  espresso: '#5A3B2E',
  canela: '#8B6A55',
  plomo: '#383A3E',
  onDark: '#F3E7D6',

  // Estados suaves y legibles (alto contraste)
  successBg: '#DCECE2',
  successBorder: '#7BA389',
  successText: '#23422E',

  warningBg: '#F9E8C8',
  warningBorder: '#D49B4B',
  warningText: '#5E3A08',

  dangerBg: '#F5D8D5',
  dangerBorder: '#C96A62',
  dangerText: '#6E1E18',
} as const;

export type AppColors = typeof colors;
````

## File: src/shared/theme/spacing.ts
````typescript
export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 20,
  xl: 28,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  pill: 999,
} as const;

export const hitTargets = {
  minTouch: 52, // Amplio y cómodo para dedos de personas mayores
  stepperButton: 48,
  inputHeight: 54,
} as const;

export const fontSizes = {
  caption: 14,
  body: 17,
  subtitle: 20,
  title: 28,
  heroNumber: 34,
} as const;
````

## File: src/shared/types/ui.types.ts
````typescript
export type MovimientoTipo = 'venta' | 'gasto' | 'fiado';

export type StockEstado = 'ok' | 'bajo' | 'agotado';

export type InventarioFiltro = 'todos' | 'por_agotarse';

export type FiadosFiltro = 'pendientes' | 'pagados';

export interface ProductoItem {
  id: string;
  nombre: string;
  precioVenta: number;
  costo: number;
  stock: number;
  stockMinimo: number;
}

export interface FiadoItem {
  id: string;
  cliente: string;
  detalle: string;
  montoPendiente: number;
  fechaTexto: string;
}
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
      "output": "server",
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
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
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

## File: src/app/(tabs)/index.tsx
````typescript
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { nuevoMovimientoSchema, type TipoMovimiento } from "@/features/caja/schemas/movimiento.schema";

type MovimientoLocal = {
  id: string;
  tipo: TipoMovimiento;
  monto: number;
  descripcion: string;
};

/**
 * Placeholder de Caja: registra movimientos solo en memoria (useState)
 * y los valida con el mismo schema que usará el service de Supabase.
 */
export default function CajaScreen() {
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [movimientos, setMovimientos] = useState<MovimientoLocal[]>([]);

  const saldo = movimientos.reduce((total, m) => (m.tipo === "ingreso" ? total + m.monto : total - m.monto), 0);

  const registrar = (tipo: TipoMovimiento) => {
    const resultado = nuevoMovimientoSchema.safeParse({
      tipo,
      monto: Number(monto.replace(",", ".")),
      descripcion: descripcion || undefined,
    });
    if (!resultado.success) {
      setError(resultado.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    const { data } = resultado;
    setMovimientos((prev) => [
      { id: String(Date.now()), tipo: data.tipo, monto: data.monto, descripcion: data.descripcion ?? "" },
      ...prev,
    ]);
    setMonto("");
    setDescripcion("");
    setError(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.etiqueta}>Saldo del día</Text>
      <Text style={[styles.saldo, saldo < 0 && styles.negativo]}>${saldo.toFixed(2)}</Text>

      <TextInput
        style={styles.input}
        placeholder="Monto (ej. 2.50)"
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />
      <TextInput
        style={styles.input}
        placeholder="Descripción (opcional)"
        value={descripcion}
        onChangeText={setDescripcion}
      />
      {error && <Text style={styles.error}>{error}</Text>}

      <View style={styles.fila}>
        <Pressable style={[styles.boton, styles.ingreso]} onPress={() => registrar("ingreso")}>
          <Text style={styles.botonTexto}>+ Ingreso</Text>
        </Pressable>
        <Pressable style={[styles.boton, styles.egreso]} onPress={() => registrar("egreso")}>
          <Text style={styles.botonTexto}>− Egreso</Text>
        </Pressable>
      </View>

      <FlatList
        style={styles.lista}
        data={movimientos}
        keyExtractor={(m) => m.id}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay movimientos.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.descripcion || (item.tipo === "ingreso" ? "Venta" : "Gasto")}</Text>
            <Text style={item.tipo === "egreso" ? styles.negativo : undefined}>
              {item.tipo === "ingreso" ? "+" : "−"}${item.monto.toFixed(2)}
            </Text>
          </View>
        )}
      />

      <Pressable style={[styles.boton, styles.mostrador]} onPress={() => router.push("/modo-mostrador")}>
        <Text style={styles.botonTexto}>🎙️ Abrir modo mostrador</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  etiqueta: { fontSize: 14, opacity: 0.6, textAlign: "center" },
  saldo: { fontSize: 36, fontWeight: "700", textAlign: "center", marginBottom: 8 },
  negativo: { color: "#D93025" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, fontSize: 16 },
  error: { color: "#D93025" },
  fila: { flexDirection: "row", gap: 10 },
  boton: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  ingreso: { backgroundColor: "#1E8E3E" },
  egreso: { backgroundColor: "#D93025" },
  mostrador: { flex: 0, backgroundColor: "#208AEF" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  lista: { flex: 1 },
  vacio: { textAlign: "center", opacity: 0.5, marginTop: 20 },
  item: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#eee" },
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
        <Stack.Screen
          name="modo-mostrador"
          options={{ title: "Modo mostrador", presentation: "fullScreenModal" }}
        />
      </Stack>
    </>
  );
}
````

## File: src/app/index.tsx
````typescript
import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../shared/theme/colors';
import { spacing } from '../shared/theme/spacing';
import { ActionButton } from '../shared/components/ActionButton';
import { InventarioScreen } from '../features/inventario/screens/InventarioScreen';
import { FiadosScreen } from '../features/fiados/screens/FiadosScreen';
import {
  MovimientoModal,
  MovimientoParsedResult,
} from '../features/caja/components/MovimientoModal';

type VistaActiva = 'inventario' | 'fiados';

export default function Index() {
  const [vista, setVista] = useState<VistaActiva>('inventario');
  const [movimientoVisible, setMovimientoVisible] = useState(false);

  const handleSaveMovimiento = (data: MovimientoParsedResult) => {
    console.log('Movimiento guardado:', data);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <ActionButton
          label="Inventario"
          variant={vista === 'inventario' ? 'primary' : 'outline'}
          onPress={() => setVista('inventario')}
          style={styles.tabBtn}
        />
        <ActionButton
          label="Fiados"
          variant={vista === 'fiados' ? 'primary' : 'outline'}
          onPress={() => setVista('fiados')}
          style={styles.tabBtn}
        />
        <ActionButton
          label="+ Anotar"
          variant="success"
          onPress={() => setMovimientoVisible(true)}
        />
      </View>

      <View style={styles.content}>
        {vista === 'inventario' ? <InventarioScreen /> : <FiadosScreen />}
      </View>

      <MovimientoModal
        visible={movimientoVisible}
        onClose={() => setMovimientoVisible(false)}
        onSave={handleSaveMovimiento}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    backgroundColor: colors.background,
  },
  tabBtn: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
````

## File: src/app/modo-mostrador.tsx
````typescript
import { useKeepAwake } from "expo-keep-awake";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * Placeholder del modo mostrador.
 * Mantiene la pantalla encendida mientras está abierto. El botón simula
 * la activación por "Cuadra" hasta que exista el reconocimiento de voz
 * (feature: voz-mostrador).
 */
export default function ModoMostradorScreen() {
  useKeepAwake();
  const [escuchando, setEscuchando] = useState(false);

  const alternarEscucha = () => {
    const activar = !escuchando;
    setEscuchando(activar);
    Speech.speak(activar ? "Cuadra lista para vender" : "Cuadra en pausa", { language: "es-EC" });
  };

  return (
    <View style={styles.container}>
      <View style={[styles.indicador, escuchando && styles.indicadorActivo]} />
      <Text style={styles.titulo}>{escuchando ? "Escuchando…" : "Di “Cuadra” para empezar"}</Text>
      <Text style={styles.subtitulo}>La pantalla se mantiene encendida mientras este modo está abierto.</Text>

      <Pressable style={[styles.boton, escuchando && styles.botonPausa]} onPress={alternarEscucha}>
        <Text style={styles.botonTexto}>{escuchando ? "Pausar" : "Activar Cuadra"}</Text>
      </Pressable>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.salir}>Salir del modo mostrador</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 14 },
  indicador: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#ccc" },
  indicadorActivo: { backgroundColor: "#1E8E3E" },
  titulo: { fontSize: 26, fontWeight: "700", textAlign: "center" },
  subtitulo: { fontSize: 15, opacity: 0.7, textAlign: "center" },
  boton: { marginTop: 12, backgroundColor: "#208AEF", paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12 },
  botonPausa: { backgroundColor: "#5F6368" },
  botonTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
  salir: { marginTop: 8, color: "#208AEF", fontSize: 15 },
});
````

## File: src/features/caja/schemas/movimiento.schema.ts
````typescript
import { z } from "zod";

export const tipoMovimientoSchema = z.enum(["ingreso", "egreso"]);
export const metodoPagoSchema = z.enum(["efectivo", "transferencia", "tarjeta"]);

/** Campos editables de un movimiento (sin valores por defecto). */
const movimientoBaseSchema = z.object({
  tipo: tipoMovimientoSchema,
  monto: z.number().positive("El monto debe ser mayor a 0"),
  descripcion: z.string().trim().max(200).nullish(),
  metodo_pago: metodoPagoSchema,
});

/** Fila de la tabla `movimientos` tal como la devuelve Supabase. */
export const movimientoSchema = movimientoBaseSchema.extend({
  id: z.uuid(),
  creado_en: z.iso.datetime({ offset: true }),
});

/** Datos para crear un movimiento (formulario o voz). */
export const nuevoMovimientoSchema = movimientoBaseSchema.extend({
  metodo_pago: metodoPagoSchema.default("efectivo"),
});

/** Datos para editar un movimiento: solo se envían los campos que cambian. */
export const actualizarMovimientoSchema = movimientoBaseSchema.partial();

export type TipoMovimiento = z.infer<typeof tipoMovimientoSchema>;
export type MetodoPago = z.infer<typeof metodoPagoSchema>;
export type Movimiento = z.infer<typeof movimientoSchema>;
export type NuevoMovimiento = z.input<typeof nuevoMovimientoSchema>;
export type ActualizarMovimiento = z.input<typeof actualizarMovimientoSchema>;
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

export async function listarMovimientos(): Promise<Movimiento[]> {
  const { data, error } = await supabase.from(TABLA).select("*").order("creado_en", { ascending: false });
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

## File: src/features/voz-mostrador/schemas/vozOrden.schema.ts
````typescript
import { z } from "zod";

/** Qué quiso hacer el usuario al hablarle a "Cuadra". */
export const intencionVozSchema = z.enum(["venta", "gasto", "fiado", "consulta", "desconocida"]);

/** Un producto mencionado en la orden: "dos colas y un pan". */
export const itemVozSchema = z.object({
  producto: z.string().trim().min(1),
  cantidad: z.number().positive().default(1),
  precio_unitario: z.number().nonnegative().optional(),
});

/**
 * Resultado de interpretar una orden de voz en el modo mostrador.
 * Es la forma que debe devolver la IA (Gemini/OpenRouter); se valida
 * con este schema antes de convertirla en movimiento o fiado.
 */
export const vozOrdenSchema = z.object({
  transcripcion: z.string().trim().min(1),
  intencion: intencionVozSchema,
  items: z.array(itemVozSchema).default([]),
  monto_total: z.number().nonnegative().optional(),
  cliente_nombre: z.string().trim().min(1).optional(),
  confianza: z.number().min(0).max(1),
});

export type IntencionVoz = z.infer<typeof intencionVozSchema>;
export type ItemVoz = z.infer<typeof itemVozSchema>;
export type VozOrden = z.infer<typeof vozOrdenSchema>;
````

## File: src/shared/lib/supabase.ts
````typescript
import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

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
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
````

## File: src/shared/types/index.ts
````typescript
// Punto único para importar los tipos principales del dominio:
// import type { Movimiento, Producto } from "@/shared/types";

export type {
  ActualizarMovimiento,
  MetodoPago,
  Movimiento,
  NuevoMovimiento,
  TipoMovimiento,
} from "@/features/caja/schemas/movimiento.schema";
export type {
  ActualizarProducto,
  NuevoProducto,
  Producto,
  Unidad,
} from "@/features/inventario/schemas/producto.schema";
export type { ActualizarFiado, EstadoFiado, Fiado, NuevoFiado } from "@/features/fiados/schemas/fiado.schema";
export type { IntencionVoz, ItemVoz, VozOrden } from "@/features/voz-mostrador/schemas/vozOrden.schema";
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
    "expo-constants": "~58.0.16",
    "expo-device": "~58.0.5",
    "expo-font": "~58.0.12",
    "expo-glass-effect": "~58.0.6",
    "expo-image": "~58.0.19",
    "expo-keep-awake": "~58.0.4",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.34",
    "expo-speech": "~58.0.4",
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

## File: src/features/fiados/schemas/fiado.schema.ts
````typescript
import { z } from 'zod';

const validMoneyText = (label: string) =>
  z
    .string({ error: `Escribe ${label}` })
    .trim()
    .min(1, `Escribe ${label}`)
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return Number.isFinite(num) && num > 0;
      },
      { message: `${label} debe ser mayor a $0.00` }
    );

export const abonoSchema = z.object({
  monto: validMoneyText('cuánto te abonó'),
});

export type AbonoFormValues = z.infer<typeof abonoSchema>;

export const nuevoFiadoSchema = z.object({
  cliente: z
    .string({ error: 'Escribe el nombre de quien fió' })
    .trim()
    .min(2, 'Escribe el nombre del cliente'),
  detalle: z
    .string({ error: 'Escribe qué llevó' })
    .trim()
    .min(2, 'Indica qué llevó (ej. Pan y leche)'),
  monto: validMoneyText('el monto fiado'),
});

export type NuevoFiadoFormValues = z.infer<typeof nuevoFiadoSchema>;
````

## File: src/features/fiados/services/fiados.service.ts
````typescript
import { FiadoItem } from '../../../shared/types/ui.types';

export const INITIAL_FIADOS: FiadoItem[] = [
  {
    id: 'f1',
    cliente: 'Doña María',
    detalle: 'Pan, leche y 2 huevos',
    montoPendiente: 6.0,
    fechaTexto: 'Ayer',
  },
  {
    id: 'f2',
    cliente: 'Don Carlos',
    detalle: 'Atún y fideos',
    montoPendiente: 4.5,
    fechaTexto: 'Hace 2 días',
  },
  {
    id: 'f3',
    cliente: 'Vecina Lucía',
    detalle: 'Aceite y azúcar',
    montoPendiente: 0,
    fechaTexto: 'Pagado hoy',
  },
];
````

## File: src/features/inventario/schemas/producto.schema.ts
````typescript
import { z } from 'zod';

const validMoneyText = (label: string, allowZero = false) =>
  z
    .string({ error: `Escribe ${label}` })
    .trim()
    .min(1, `Escribe ${label}`)
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return Number.isFinite(num);
      },
      { message: `Escribe un monto válido en ${label}` }
    )
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return allowZero ? num >= 0 : num > 0;
      },
      {
        message: allowZero
          ? `${label} no puede ser menor a $0.00`
          : `${label} debe ser mayor a $0.00`,
      }
    );

const validIntegerText = (label: string, minValue = 0) =>
  z
    .string({ error: `Escribe ${label}` })
    .trim()
    .min(1, `Escribe ${label}`)
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return Number.isInteger(num);
      },
      { message: `${label} debe ser un número entero (ej. 10)` }
    )
    .refine(
      (val) => {
        const num = Number(val.replace(',', '.'));
        return num >= minValue;
      },
      { message: `${label} no puede ser menor a ${minValue}` }
    );

export const productoSchema = z.object({
  nombre: z
    .string({ error: 'Escribe el nombre del producto' })
    .trim()
    .min(2, 'El nombre debe tener al menos 2 letras'),
  precioVenta: validMoneyText('el precio de venta', false),
  costo: validMoneyText('el costo', true),
  stock: validIntegerText('la cantidad actual', 0),
  stockMinimo: validIntegerText('el aviso de poco stock', 0),
});

export type ProductoFormValues = z.infer<typeof productoSchema>;

export interface ProductoParsedValues {
  nombre: string;
  precioVenta: number;
  costo: number;
  stock: number;
  stockMinimo: number;
}
````

## File: src/features/inventario/services/productos.service.ts
````typescript
import { ProductoItem, StockEstado } from '../../../shared/types/ui.types';

export const INITIAL_PRODUCTOS: ProductoItem[] = [
  {
    id: '1',
    nombre: 'Arroz 1 kg',
    precioVenta: 2.5,
    costo: 1.4,
    stock: 15,
    stockMinimo: 4,
  },
  {
    id: '2',
    nombre: 'Aceite Girasol 1 L',
    precioVenta: 4.2,
    costo: 2.9,
    stock: 2,
    stockMinimo: 3,
  },
  {
    id: '3',
    nombre: 'Huevos AA x12',
    precioVenta: 3.1,
    costo: 2.2,
    stock: 0,
    stockMinimo: 2,
  },
];

export function getStockEstado(stock: number, stockMinimo: number): StockEstado {
  if (stock <= 0) return 'agotado';
  if (stock <= stockMinimo) return 'bajo';
  return 'ok';
}

export function getStockLabel(stock: number, stockMinimo: number): string {
  const estado = getStockEstado(stock, stockMinimo);
  if (estado === 'agotado') return '¡Se acabó!';
  if (estado === 'bajo') return `Quedan ${stock} · ¡Poco!`;
  return `Quedan ${stock}`;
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
- Un feature no importa archivos internos de otro feature; lo común va en `shared/`.
- Usa el alias `@/` (apunta a `src/`): `import { supabase } from "@/shared/lib/supabase"`.

## Supabase

El cliente está en `src/shared/lib/supabase.ts`, guarda la sesión en AsyncStorage y lee
`EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY` desde `.env`.
Los services esperan las tablas `movimientos`, `productos` y `fiados` con columnas en
snake_case iguales a los campos de cada schema.
````
