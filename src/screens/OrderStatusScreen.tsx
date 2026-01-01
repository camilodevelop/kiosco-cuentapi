import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';

type OrderStatusScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'OrderStatus'>;
type OrderStatusScreenRouteProp = RouteProp<RootStackParamList, 'OrderStatus'>;

interface OrderStatusScreenProps {
  navigation: OrderStatusScreenNavigationProp;
  route: OrderStatusScreenRouteProp;
}

const steps = [
  { id: 1, title: 'Pedido Recibido', icon: '📝', description: 'Tu orden ha sido confirmada' },
  { id: 2, title: 'En Preparación', icon: '👨‍🍳', description: 'Nuestro chef está preparando tu orden' },
  { id: 3, title: 'Casi Listo', icon: '⏱️', description: 'Últimos detalles de presentación' },
  { id: 4, title: 'Listo para Recoger', icon: '✅', description: 'Tu orden está lista' },
];

export const OrderStatusScreen: React.FC<OrderStatusScreenProps> = ({ navigation, route }) => {
  const { orderNumber } = route.params;
  const [currentStep, setCurrentStep] = useState(2);

  // Simulate order progress
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < 4) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 5000); // Progress every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleNewOrder = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Estado del Pedido</Text>
        <View style={styles.orderNumberCard}>
          <Text style={styles.orderLabel}>Orden</Text>
          <Text style={styles.orderNumber}>#{orderNumber}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Timeline */}
        <View style={styles.timeline}>
          {steps.map((step, index) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const isUpcoming = currentStep < step.id;

            return (
              <View key={step.id}>
                <View style={styles.stepContainer}>
                  {/* Icon */}
                  <View
                    style={[
                      styles.stepIcon,
                      isCompleted && styles.stepIconCompleted,
                      isCurrent && styles.stepIconCurrent,
                      isUpcoming && styles.stepIconUpcoming,
                    ]}
                  >
                    <Text style={styles.stepEmoji}>{step.icon}</Text>
                  </View>

                  {/* Content */}
                  <View style={styles.stepContent}>
                    <Text
                      style={[
                        styles.stepTitle,
                        (isCompleted || isCurrent) && styles.stepTitleActive,
                      ]}
                    >
                      {step.title}
                    </Text>
                    <Text
                      style={[
                        styles.stepDescription,
                        (isCompleted || isCurrent) && styles.stepDescriptionActive,
                      ]}
                    >
                      {step.description}
                    </Text>
                    {isCurrent && (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentBadgeText}>En proceso</Text>
                      </View>
                    )}
                    {isCompleted && (
                      <View style={styles.completedBadge}>
                        <Text style={styles.completedBadgeText}>✓ Completado</Text>
                      </View>
                    )}
                  </View>
                </View>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <View
                    style={[
                      styles.connector,
                      isCompleted && styles.connectorCompleted,
                    ]}
                  />
                )}
              </View>
            );
          })}
        </View>

        {/* Estimated Time */}
        {currentStep < 4 && (
          <View style={styles.estimateCard}>
            <Text style={styles.estimateIcon}>⏱️</Text>
            <Text style={styles.estimateLabel}>Tiempo estimado restante</Text>
            <Text style={styles.estimateTime}>
              {currentStep === 1 && '15-20 min'}
              {currentStep === 2 && '10-15 min'}
              {currentStep === 3 && '5 min'}
            </Text>
          </View>
        )}

        {/* Ready Message */}
        {currentStep === 4 && (
          <View style={styles.readyCard}>
            <Text style={styles.readyEmoji}>🎉</Text>
            <Text style={styles.readyTitle}>¡Tu orden está lista!</Text>
            <Text style={styles.readyText}>
              Por favor acércate al mostrador para recoger tu pedido
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          title="Realizar Nueva Orden"
          onPress={handleNewOrder}
          variant={currentStep === 4 ? 'primary' : 'outline'}
          size="lg"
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
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  orderNumberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  orderLabel: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginRight: spacing.sm,
  },
  orderNumber: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.red,
  },
  content: {
    padding: spacing.xl,
  },
  timeline: {
    marginBottom: spacing.xl,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  stepIconCompleted: {
    backgroundColor: colors.success,
  },
  stepIconCurrent: {
    backgroundColor: colors.red,
  },
  stepIconUpcoming: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepEmoji: {
    fontSize: 28,
  },
  stepContent: {
    flex: 1,
    paddingTop: spacing.xs,
  },
  stepTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  stepTitleActive: {
    color: colors.foreground,
  },
  stepDescription: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginBottom: spacing.sm,
  },
  stepDescriptionActive: {
    color: colors.muted,
  },
  currentBadge: {
    alignSelf: 'flex-start',
    backgroundColor: `${colors.red}20`,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  currentBadgeText: {
    fontSize: fontSize.xs,
    color: colors.red,
    fontWeight: '600',
  },
  completedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: `${colors.success}20`,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  completedBadgeText: {
    fontSize: fontSize.xs,
    color: colors.success,
    fontWeight: '600',
  },
  connector: {
    width: 2,
    height: 40,
    backgroundColor: colors.border,
    marginLeft: 29,
    marginVertical: spacing.xs,
  },
  connectorCompleted: {
    backgroundColor: colors.success,
  },
  estimateCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
  },
  estimateIcon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  estimateLabel: {
    fontSize: fontSize.md,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  estimateTime: {
    fontSize: fontSize.xxxl,
    fontWeight: '700',
    color: colors.red,
  },
  readyCard: {
    backgroundColor: colors.success,
    borderRadius: borderRadius.lg,
    padding: spacing.xxl,
    alignItems: 'center',
  },
  readyEmoji: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  readyTitle: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  readyText: {
    fontSize: fontSize.md,
    color: colors.foreground,
    textAlign: 'center',
    opacity: 0.9,
  },
  footer: {
    padding: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
