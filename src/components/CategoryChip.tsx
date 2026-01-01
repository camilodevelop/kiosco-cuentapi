import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, borderRadius, spacing, fontSize } from '../theme';

interface CategoryChipProps {
  id: string;
  name: string;
  icon: string;
  isActive: boolean;
  onPress: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  name,
  icon,
  isActive,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.chip, isActive && styles.activeChip]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.name, isActive && styles.activeName]}>{name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  activeChip: {
    backgroundColor: colors.red,
    borderColor: colors.red,
  },
  icon: {
    fontSize: fontSize.lg,
    marginRight: spacing.xs,
  },
  name: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
  },
  activeName: {
    color: colors.foreground,
  },
});
