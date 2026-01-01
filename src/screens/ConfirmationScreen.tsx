import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';

type ConfirmationScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Confirmation'>;
type ConfirmationScreenRouteProp = RouteProp<RootStackParamList, 'Confirmation'>;

interface ConfirmationScreenProps {
  navigation: ConfirmationScreenNavigationProp;
  route: ConfirmationScreenRouteProp;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({ navigation, route }) => {
  const { orderNumber } = route.params;

  const handleViewStatus = () => {
    navigation.navigate('OrderStatus', { orderNumber });
  };

  const handleNewOrder = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Success Animation */}
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>¡Pago Exitoso!</Text>
        <Text style={styles.subtitle}>Tu orden ha sido confirmada</Text>

        {/* Order Number */}
        <View style={styles.orderCard}>
          <Text style={styles.orderLabel}>Número de Orden</Text>
          <Text style={styles.orderNumber}>#{orderNumber}</Text>
          <View style={styles.divider} />
          <Text style={styles.orderInfo}>
            Tu orden está siendo preparada. Recibirás una notificación cuando esté lista.
          </Text>
        </View>

        {/* Info Cards */}
        <View style={styles.infoCards}>
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>⏱️</Text>
            <Text style={styles.infoTitle}>Tiempo estimado</Text>
            <Text style={styles.infoValue}>15-20 min</Text>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>👨‍🍳</Text>
            <Text style={styles.infoTitle}>Estado</Text>
            <Text style={styles.infoValue}>En preparación</Text>
          </View>
        </View>
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <Button
          title="Ver Estado del Pedido"
          onPress={handleViewStatus}
          variant="primary"
          size="lg"
          style={styles.button}
        />
        <Button
          title="Realizar Nueva Orden"
          onPress={handleNewOrder}
          variant="outline"
          size="lg"
          style={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: 60,
    color: colors.foreground,
    fontWeight: '700',
  },
  title: {
    fontSize: fontSize.xxxl + 8,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSize.lg,
    color: colors.muted,
    marginBottom: spacing.xxl,
    textAlign: 'center',
  },
  orderCard: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  orderLabel: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  orderNumber: {
    fontSize: 48,
    fontWeight: '900',
    color: colors.red,
    marginBottom: spacing.lg,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.lg,
  },
  orderInfo: {
    fontSize: fontSize.md,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
  infoCards: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
  },
  infoCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  infoTitle: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.foreground,
  },
  footer: {
    padding: spacing.xl,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  button: {
    width: '100%',
  },
});
