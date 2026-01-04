import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { categories, menuItems } from '../data/menuData';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { CategoryChip } from '../components/CategoryChip';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { Logo } from '../components/Logo';

type MenuScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Menu'>;
type MenuScreenRouteProp = RouteProp<RootStackParamList, 'Menu'>;

interface MenuScreenProps {
  navigation: MenuScreenNavigationProp;
  route: MenuScreenRouteProp;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({ navigation, route }) => {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const { cart, cartCount, cartTotal } = useCart();

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <Logo size="sm" />
          
          {cartCount > 0 && (
            <TouchableOpacity
              style={styles.cartButton}
              onPress={() => navigation.navigate('Cart')}
              activeOpacity={0.7}
            >
              <Text style={styles.cartIcon}>🛒</Text>
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
              <Text style={styles.cartTotal}>${Math.round(cartTotal).toLocaleString('es-CO')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              id={cat.id}
              name={cat.name}
              icon={cat.icon}
              isActive={activeCategory === cat.id}
              onPress={() => setActiveCategory(cat.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Category Title */}
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryTitle}>
          {categories.find((c) => c.id === activeCategory)?.icon}{' '}
          {categories.find((c) => c.id === activeCategory)?.name}
        </Text>
        <Text style={styles.categorySubtitle}>
          {filteredItems.length} productos disponibles
        </Text>
      </View>

      {/* Products Grid */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {filteredItems.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <ProductCard
                item={item}
                onPress={() => navigation.navigate('ProductDetail', { item })}
              />
            </View>
          ))}
        </View>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🍱</Text>
            <Text style={styles.emptyTitle}>Próximamente</Text>
            <Text style={styles.emptyText}>
              Estamos preparando nuevos productos para esta categoría
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Cart FAB */}
      {cartCount > 0 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('Cart')}
          activeOpacity={0.8}
        >
          <Text style={styles.fabText}>{cartCount}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xxl + 20,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    marginBottom: spacing.md,
  },
  backText: {
    fontSize: fontSize.md,
    color: colors.red,
    fontWeight: '600',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cartIcon: {
    fontSize: fontSize.lg,
    marginRight: spacing.xs,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.red,
    borderRadius: borderRadius.full,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.foreground,
  },
  cartTotal: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.red,
    marginLeft: spacing.xs,
  },
  categoriesContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categories: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  categoryHeader: {
    padding: spacing.xl,
    paddingBottom: spacing.md,
  },
  categoryTitle: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  categorySubtitle: {
    fontSize: fontSize.sm,
    color: colors.muted,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: 120,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  productCard: {
    width: '48%',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.xl,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.muted,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.foreground,
  },
});
