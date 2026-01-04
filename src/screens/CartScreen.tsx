import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';
import { QuantitySelector } from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';

type CartScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

interface CartScreenProps {
  navigation: CartScreenNavigationProp;
}

export const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
  const { cart, updateQuantity, removeItem, cartTotal } = useCart();

  const subtotal = cartTotal;
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  const handleCheckout = () => {
    navigation.navigate('Payment', { total });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Tu Pedido</Text>
        <Text style={styles.subtitle}>
          {cart.length} {cart.length === 1 ? 'producto' : 'productos'}
        </Text>
      </View>

      {/* Cart Items */}
      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🍱</Text>
          <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
          <Text style={styles.emptyText}>
            Explora nuestro menú y agrega tus platillos favoritos
          </Text>
          <Button
            title="Ver Menú"
            onPress={() => navigation.goBack()}
            variant="primary"
            size="lg"
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {cart.map((cartItem) => (
              <View key={cartItem.item.id} style={styles.cartItem}>
                <Image source={cartItem.item.image} style={styles.itemImage} />
                
                <View style={styles.itemContent}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.itemName} numberOfLines={1}>
                      {cartItem.item.name}
                    </Text>
                    <TouchableOpacity
                      onPress={() => removeItem(cartItem.item.id)}
                      style={styles.deleteButton}
                    >
                      <Text style={styles.deleteIcon}>🗑️</Text>
                    </TouchableOpacity>
                  </View>

                  {cartItem.customizations && cartItem.customizations.length > 0 && (
                    <Text style={styles.customizations} numberOfLines={2}>
                      {cartItem.customizations.join(', ')}
                    </Text>
                  )}

                  <View style={styles.itemFooter}>
                    <QuantitySelector
                      quantity={cartItem.quantity}
                      onIncrement={() =>
                        updateQuantity(cartItem.item.id, cartItem.quantity + 1)
                      }
                      onDecrement={() =>
                        updateQuantity(cartItem.item.id, Math.max(1, cartItem.quantity - 1))
                      }
                    />
                    <Text style={styles.itemPrice}>
                      ${Math.round(cartItem.item.price * cartItem.quantity).toLocaleString('es-CO')}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Summary */}
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${Math.round(subtotal).toLocaleString('es-CO')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>IVA (16%)</Text>
              <Text style={styles.summaryValue}>${Math.round(tax).toLocaleString('es-CO')}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${Math.round(total).toLocaleString('es-CO')}</Text>
            </View>

            <Button
              title="Proceder al Pago"
              onPress={handleCheckout}
              size="lg"
            />
          </View>
        </>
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
    paddingBottom: spacing.lg,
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
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.muted,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: 400,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
    resizeMode: 'cover',
  },
  itemContent: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  itemName: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
    flex: 1,
  },
  deleteButton: {
    padding: spacing.xs,
  },
  deleteIcon: {
    fontSize: fontSize.lg,
  },
  customizations: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginBottom: spacing.sm,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.red,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  emptyButton: {
    paddingHorizontal: spacing.xxl,
  },
  summary: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: spacing.xl,
    padding: spacing.xl,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: fontSize.md,
    color: colors.muted,
  },
  summaryValue: {
    fontSize: fontSize.md,
    color: colors.muted,
  },
  totalRow: {
    paddingTop: spacing.md,
    marginTop: spacing.sm,
    borderTopWidth: 2,
    borderTopColor: colors.red,
    marginBottom: spacing.lg,
    backgroundColor: colors.red + '10',
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  totalLabel: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.foreground,
  },
  totalValue: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.foreground,
  },
});
