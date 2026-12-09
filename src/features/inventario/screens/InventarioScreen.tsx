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