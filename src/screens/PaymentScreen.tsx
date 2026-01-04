import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import * as TEF from '../services/tef';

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
  const [tefState, setTefState] = useState<string>('');
  const [tefMessage, setTefMessage] = useState<string>('');

  const paymentMethods = [
    { id: 'card' as PaymentMethod, name: 'Tarjeta', icon: '💳' },
    { id: 'cash' as PaymentMethod, name: 'Efectivo', icon: '💵' },
    { id: 'digital' as PaymentMethod, name: 'Pago Digital', icon: '📱' },
  ];

  // Suscribirse a eventos TEF
  useEffect(() => {
    const statusSubscription = TEF.onStatusChange((event) => {
      console.log('TEF Status:', event);
      setTefState(event.state);
      setTefMessage(event.message);
    });

    const resultSubscription = TEF.onResult((result) => {
      console.log('TEF Result:', result);
      setIsProcessing(false);
      
      if (TEF.isApproved(result)) {
        // Transacción aprobada
        Alert.alert(
          'Pago Aprobado ✓',
          `Código de autorización: ${result.authCode || 'N/A'}\nReferencia: ${result.rrn || 'N/A'}`,
          [
            {
              text: 'Continuar',
              onPress: () => {
                clearCart();
                navigation.replace('Confirmation', { 
                  orderNumber: result.receiptNumber || `ORD${Date.now()}` 
                });
              }
            }
          ]
        );
      } else if (TEF.isDeclined(result)) {
        // Transacción negada
        Alert.alert(
          'Pago No Procesado',
          result.description,
          [{ text: 'Intentar de nuevo' }]
        );
      } else if (TEF.isError(result)) {
        // Error
        Alert.alert(
          'Error de Pago',
          result.message,
          [{ text: 'Aceptar' }]
        );
      } else if (TEF.isUnknown(result)) {
        // Estado desconocido
        Alert.alert(
          'Estado Desconocido',
          'No se pudo confirmar el pago. Por favor, consulte con el supervisor antes de reintentar.',
          [{ text: 'Entendido' }]
        );
      }
    });

    const errorSubscription = TEF.onError((error) => {
      console.error('TEF Error:', error);
      setIsProcessing(false);
      Alert.alert('Error', error.message);
    });

    return () => {
      statusSubscription.remove();
      resultSubscription.remove();
      errorSubscription.remove();
    };
  }, [navigation, clearCart]);

  const handlePayment = async () => {
    if (selectedMethod === 'card') {
      // Pago con tarjeta usando datáfono
      await handleCardPayment();
    } else {
      // Otros métodos de pago (simulados)
      handleOtherPayments();
    }
  };

  const handleCardPayment = async () => {
    setIsProcessing(true);
    
    try {
      // Los precios ya están en pesos enteros (COP)
      const amountInPesos = Math.round(total);
      const taxInPesos = Math.round(amountInPesos * 0.19); // 19% IVA en Colombia
      const subtotalInPesos = amountInPesos - taxInPesos;
      
      // Generar ID de orden único
      const orderId = `ORD${Date.now().toString().slice(-8)}`;
      
      console.log('Iniciando pago con datáfono:', {
        orderId,
        amount: subtotalInPesos,
        tax: taxInPesos,
        total: amountInPesos
      });
      
      // Iniciar transacción con datáfono (montos en pesos enteros)
      const result = await TEF.startPurchase({
        orderId,
        amount: subtotalInPesos,
        tax: taxInPesos,
        registerId: 'KIOSK01',
      });
      
      // Procesar el resultado directamente desde la promesa
      setIsProcessing(false);
      
      if (TEF.isApproved(result)) {
        Alert.alert(
          'Pago Aprobado ✓',
          `Código de autorización: ${result.authCode || 'N/A'}\nReferencia: ${result.rrn || 'N/A'}`,
          [
            {
              text: 'Continuar',
              onPress: () => {
                clearCart();
                navigation.replace('Confirmation', { 
                  orderNumber: result.receiptNumber || `ORD${Date.now()}` 
                });
              }
            }
          ]
        );
      } else if (TEF.isDeclined(result)) {
        Alert.alert(
          'Pago No Procesado',
          result.description,
          [{ text: 'Intentar de nuevo' }]
        );
      } else if (TEF.isError(result)) {
        Alert.alert(
          'Error de Pago',
          result.message,
          [{ text: 'Aceptar' }]
        );
      } else if (TEF.isUnknown(result)) {
        Alert.alert(
          'Estado Desconocido',
          'No se pudo confirmar el pago. Por favor, consulte con el supervisor antes de reintentar.',
          [{ text: 'Entendido' }]
        );
      }
      
    } catch (error: any) {
      setIsProcessing(false);
      console.error('Error al iniciar pago:', error);
      Alert.alert(
        'Error',
        error.message || 'No se pudo iniciar el pago con el datáfono. Verifique la conexión.',
        [{ text: 'Aceptar' }]
      );
    }
  };

  const handleOtherPayments = () => {
    setIsProcessing(true);
    
    // Simulate payment processing for cash/digital
    setTimeout(() => {
      setIsProcessing(false);
      const orderNumber = Math.floor(100 + Math.random() * 900).toString();
      clearCart();
      navigation.replace('Confirmation', { orderNumber });
    }, 2000);
  };

  // TEMPORAL: Detectar datáfono y solicitar permisos
  const detectDatafono = async () => {
    try {
      const devices = await TEF.listUsbDevices();
      
      if (devices.length === 0) {
        Alert.alert(
          'No se detectaron dispositivos',
          'Asegúrate de que el datáfono esté conectado con cable USB OTG',
          [{ text: 'OK' }]
        );
        return;
      }

      // Buscar datáfono Credibanco (VID: 0x294A, PID: 0x3101)
      const datafono = devices.find(d => 
        d.vendorIdHex === '0x294A' && d.productIdHex === '0x3101'
      );

      if (!datafono) {
        let message = `No se encontró el datáfono Credibanco.\n\nDispositivos conectados:\n\n`;
        devices.forEach((device, index) => {
          message += `#${index + 1}: VID: ${device.vendorIdHex}, PID: ${device.productIdHex}\n`;
        });
        Alert.alert('Datáfono no encontrado', message, [{ text: 'OK' }]);
        return;
      }

      // Verificar permisos
      if (!datafono.hasPermission) {
        Alert.alert(
          'Datáfono Detectado',
          `Se encontró el datáfono:\n\nVID: ${datafono.vendorIdHex}\nPID: ${datafono.productIdHex}\n\nSe solicitarán permisos USB.`,
          [
            { text: 'Cancelar', style: 'cancel' },
            { 
              text: 'Solicitar Permisos', 
              onPress: async () => {
                try {
                  const granted = await TEF.requestUsbPermission();
                  if (granted) {
                    Alert.alert('✓', 'Permisos ya otorgados');
                  } else {
                    Alert.alert(
                      'Permiso Solicitado',
                      'Acepta el permiso USB en el diálogo del sistema y presiona "Detectar Datáfono" nuevamente.',
                      [{ text: 'OK' }]
                    );
                  }
                } catch (error: any) {
                  Alert.alert('Error', error.message || 'Error al solicitar permisos');
                }
              }
            }
          ]
        );
      } else {
        Alert.alert(
          'Datáfono Listo ✓',
          `El datáfono está conectado y tiene permisos:\n\nVID: ${datafono.vendorIdHex}\nPID: ${datafono.productIdHex}\n\nYa puedes procesar pagos con tarjeta.`,
          [{ text: 'OK' }]
        );
      }
      
      // También logear en consola
      console.log('========== DISPOSITIVOS USB ==========');
      console.log(JSON.stringify(devices, null, 2));
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Error al detectar dispositivos USB');
      console.error('Error detecting USB:', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        
        {/* BOTÓN TEMPORAL DE DETECCIÓN */}
        <TouchableOpacity 
          onPress={detectDatafono}
          style={styles.detectButton}
        >
          <Text style={styles.detectButtonText}>🔍 Detectar Datáfono</Text>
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
          <Text style={styles.totalAmount}>${Math.round(total).toLocaleString('es-CO')}</Text>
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

      {/* Modal de procesamiento del datáfono */}
      {isProcessing && selectedMethod === 'card' && (
        <View style={styles.processingOverlay}>
          <View style={styles.processingModal}>
            <ActivityIndicator size="large" color={colors.red} />
            <Text style={styles.processingTitle}>
              {TEF.getStateMessage(tefState)}
            </Text>
            {tefMessage && (
              <Text style={styles.processingMessage}>{tefMessage}</Text>
            )}
            <Text style={styles.processingHint}>
              {tefState === 'WAIT_RESULT' 
                ? '🔐 No retire la tarjeta hasta que se complete' 
                : 'Por favor espere...'}
            </Text>
          </View>
        </View>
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
  detectButton: {
    backgroundColor: colors.red,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    alignSelf: 'flex-start',
  },
  detectButtonText: {
    color: colors.foreground,
    fontSize: fontSize.sm,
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
    paddingBottom: spacing.xl + 80, // Espacio para el botón del footer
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
    paddingBottom: spacing.xxl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
  },
  processingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  processingModal: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xxl,
    width: '80%',
    maxWidth: 400,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.red,
  },
  processingTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.foreground,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  processingMessage: {
    fontSize: fontSize.md,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  processingHint: {
    fontSize: fontSize.sm,
    color: colors.red,
    textAlign: 'center',
    marginTop: spacing.lg,
    fontWeight: '600',
  },
});
