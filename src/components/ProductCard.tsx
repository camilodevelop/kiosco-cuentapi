import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { MenuItem } from '../types';
import { colors, borderRadius, spacing, fontSize } from '../theme';

interface ProductCardProps {
  item: MenuItem;
  onPress: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image source={item.image} style={styles.image} />
      
      {item.badge && (
        <View style={[styles.badge, item.badge === 'popular' ? styles.popularBadge : styles.newBadge]}>
          <Text style={styles.badgeText}>
            {item.badge === 'popular' ? '🔥 Popular' : '✨ Nuevo'}
          </Text>
        </View>
      )}
      
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>${Math.round(item.price).toLocaleString('es-CO')}</Text>
          {item.spiceLevel && (
            <Text style={styles.spice}>
              {'🌶️'.repeat(item.spiceLevel)}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  popularBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
  },
  newBadge: {
    backgroundColor: 'rgba(168, 85, 247, 0.9)',
  },
  badgeText: {
    fontSize: fontSize.xs,
    color: colors.foreground,
    fontWeight: '600',
  },
  content: {
    padding: spacing.md,
  },
  name: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.muted,
    lineHeight: 18,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.red,
  },
  spice: {
    fontSize: fontSize.sm,
  },
});
