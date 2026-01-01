import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';

type PaymentScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Payment'>;
type PaymentScreenRouteProp = RouteProp<RootStackParamList, 'Payment'>;

interface PaymentScreenProps {
  navigation: PaymentScreenNavigationProp;
  route: PaymentScreenRouteProp;
}

type PaymentMethod = 'card' | 'cash' | 'digital';

export const PaymentScreen: React.FC<PaymentScreenProps> = ({ navigation, route }) => {
  const { total } = route.params;
  const { clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    { id: 'card' as PaymentMethod, name: 'Tarjeta', icon: '💳' },
    { id: 'cash' as PaymentMethod, name: 'Efectivo', icon: '💵' },
    { id: 'digital' as PaymentMethod, name: 'Pago Digital', icon: '📱' },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      const orderNumber = Math.floor(100 + Math.random() * 900).toString();
      clearCart();
      navigation.replace('Confirmation', { orderNumber });
    }, 2000);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Método de Pago</Text>
        <Text style={styles.subtitle}>Selecciona cómo deseas pagar</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Payment Methods */}
        <View style={styles.methodsContainer}>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodCard,
                selectedMethod === method.id && styles.methodCardActive,
              ]}
              onPress={() => setSelectedMethod(method.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.methodIcon}>{method.icon}</Text>
              <Text
                style={[
                  styles.methodName,
                  selectedMethod === method.id && styles.methodNameActive,
                ]}
              >
                {method.name}
              </Text>
              {selectedMethod === method.id && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Información del Pago</Text>
          
          {selectedMethod === 'card' && (
            <View style={styles.infoContent}>
              <Text style={styles.infoText}>
                💳 Inserta o acerca tu tarjeta en el terminal de pago cuando estés listo.
              </Text>
              <Text style={styles.infoSubtext}>
                Aceptamos Visa, Mastercard, y American Express
              </Text>
            </View>
          )}
          
          {selectedMethod === 'cash' && (
            <View style={styles.infoContent}>
              <Text style={styles.infoText}>
                💵 Acércate a la caja para completar tu pago en efectivo.
              </Text>
              <Text style={styles.infoSubtext}>
                Por favor, ten el monto exacto o cambio disponible
              </Text>
            </View>
          )}
          
          {selectedMethod === 'digital' && (
            <View style={styles.infoContent}>
              <Text style={styles.infoText}>
                📱 Escanea el código QR con tu aplicación de pago preferida.
              </Text>
              <Text style={styles.infoSubtext}>
                Aceptamos Apple Pay, Google Pay, y transferencias
              </Text>
            </View>
          )}
        </View>

        {/* Total Summary */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total a Pagar</Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          title={isProcessing ? 'Procesando...' : 'Confirmar Pago'}
          onPress={handlePayment}
          size="lg"
          loading={isProcessing}
          disabled={isProcessing}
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
    fontSize: fontSize.md,
    color: colors.muted,
  },
  content: {
    padding: spacing.xl,
  },
  methodsContainer: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  methodCardActive: {
    borderColor: colors.red,
    backgroundColor: `${colors.red}15`,
  },
  methodIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  methodName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    flex: 1,
  },
  methodNameActive: {
    color: colors.red,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    fontSize: fontSize.sm,
    color: colors.background,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  infoTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  infoContent: {
    gap: spacing.sm,
  },
  infoText: {
    fontSize: fontSize.md,
    color: colors.foreground,
    lineHeight: 22,
  },
  infoSubtext: {
    fontSize: fontSize.sm,
    color: colors.muted,
    lineHeight: 20,
  },
  totalCard: {
    backgroundColor: colors.red,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: fontSize.md,
    color: colors.foreground,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  totalAmount: {
    fontSize: 48,
    fontWeight: '900',
    color: colors.foreground,
  },
  footer: {
    padding: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
