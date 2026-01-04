import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';
import { QuantitySelector } from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';

type ProductDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;
type ProductDetailScreenRouteProp = RouteProp<RootStackParamList, 'ProductDetail'>;

interface ProductDetailScreenProps {
  navigation: ProductDetailScreenNavigationProp;
  route: ProductDetailScreenRouteProp;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ navigation, route }) => {
  const { item } = route.params;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);

  const toggleCustomization = (customization: string) => {
    if (selectedCustomizations.includes(customization)) {
      setSelectedCustomizations(selectedCustomizations.filter((c) => c !== customization));
    } else {
      setSelectedCustomizations([...selectedCustomizations, customization]);
    }
  };

  const handleAddToCart = () => {
    addToCart(item, quantity, selectedCustomizations);
    navigation.goBack();
  };

  const allCustomizations = [
    ...(item.customizations?.proteins || []),
    ...(item.customizations?.sauces || []),
    ...(item.customizations?.toppings || []),
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.image} />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>
          
          {item.badge && (
            <View style={[styles.badge, item.badge === 'popular' ? styles.popularBadge : styles.newBadge]}>
              <Text style={styles.badgeText}>
                {item.badge === 'popular' ? '🔥 Popular' : '✨ Nuevo'}
              </Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.name}>{item.name}</Text>
              {item.spiceLevel && (
                <Text style={styles.spice}>
                  {'🌶️'.repeat(item.spiceLevel)}
                </Text>
              )}
            </View>
            <Text style={styles.price}>${Math.round(item.price).toLocaleString('es-CO')}</Text>
          </View>

          <Text style={styles.description}>{item.description}</Text>

          {/* Customizations */}
          {allCustomizations.length > 0 && (
            <View style={styles.customizationsSection}>
              <Text style={styles.sectionTitle}>Personaliza tu orden</Text>
              <View style={styles.customizations}>
                {allCustomizations.map((customization) => (
                  <TouchableOpacity
                    key={customization}
                    style={[
                      styles.customizationChip,
                      selectedCustomizations.includes(customization) &&
                        styles.customizationChipActive,
                    ]}
                    onPress={() => toggleCustomization(customization)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.customizationText,
                        selectedCustomizations.includes(customization) &&
                          styles.customizationTextActive,
                      ]}
                    >
                      {customization}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <Text style={styles.sectionTitle}>Cantidad</Text>
            <QuantitySelector
              quantity={quantity}
              onIncrement={() => setQuantity(quantity + 1)}
              onDecrement={() => setQuantity(Math.max(1, quantity - 1))}
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerContent}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalPrice}>
              ${Math.round(item.price * quantity).toLocaleString('es-CO')}
            </Text>
          </View>
          <Button
            title="Agregar al Carrito"
            onPress={handleAddToCart}
            size="lg"
            style={styles.addButton}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    position: 'relative',
    height: 400,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: spacing.xxl + 20,
    left: spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  backButtonText: {
    fontSize: fontSize.md,
    color: colors.foreground,
    fontWeight: '600',
  },
  badge: {
    position: 'absolute',
    top: spacing.xxl + 20,
    right: spacing.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  popularBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
  },
  newBadge: {
    backgroundColor: 'rgba(168, 85, 247, 0.9)',
  },
  badgeText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
    fontWeight: '600',
  },
  content: {
    padding: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  headerLeft: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.xxxl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  spice: {
    fontSize: fontSize.lg,
  },
  price: {
    fontSize: fontSize.xxxl,
    fontWeight: '700',
    color: colors.red,
    marginLeft: spacing.md,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.muted,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  customizationsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  customizations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  customizationChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  customizationChipActive: {
    backgroundColor: colors.red,
    borderColor: colors.red,
  },
  customizationText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
    fontWeight: '600',
  },
  customizationTextActive: {
    color: colors.background,
  },
  quantitySection: {
    marginBottom: spacing.xl,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  totalLabel: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  totalPrice: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.red,
  },
  addButton: {
    flex: 1,
    marginLeft: spacing.lg,
  },
});
