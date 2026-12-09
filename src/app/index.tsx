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