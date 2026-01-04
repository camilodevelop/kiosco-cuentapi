import { NativeModules, NativeEventEmitter, EmitterSubscription, Platform } from 'react-native';

const { CredibancoTef } = NativeModules;

// Verificar si el módulo está disponible
const isModuleAvailable = !!CredibancoTef;

if (!isModuleAvailable) {
  console.warn(
    'Módulo CredibancoTef no encontrado. ' +
    'Asegúrate de haber compilado la app Android y registrado el módulo.'
  );
}

const tefEmitter = isModuleAvailable ? new NativeEventEmitter(CredibancoTef) : null;

// ========== TIPOS ==========

export interface PurchaseParams {
  orderId: string;
  amount: number;        // En centavos
  tax: number;           // En centavos
  tip?: number;          // En centavos (opcional)
  iac?: number;          // Impuesto al consumo en centavos (opcional)
  registerId?: string;   // ID de la caja
  cashierId?: string;    // ID del cajero (opcional)
}

export interface ApprovedResult {
  status: 'APPROVED';
  responseCode: string;
  receiptNumber?: string;
  rrn?: string;
  terminalId?: string;
  transactionDate?: string;
  transactionTime?: string;
  authCode?: string;
  maskedPan?: string;
  responseHex: string;
}

export interface DeclinedResult {
  status: 'DECLINED';
  responseCode: string;
  description: string;
  responseHex?: string;
}

export interface ErrorResult {
  status: 'ERROR';
  code: string;
  message: string;
  responseHex?: string;
}

export interface UnknownResult {
  status: 'UNKNOWN';
  requestHex: string;
  message: string;
}

export interface CancelledResult {
  status: 'CANCELLED';
  message: string;
}

export type PurchaseResult = 
  | ApprovedResult 
  | DeclinedResult 
  | ErrorResult 
  | UnknownResult 
  | CancelledResult;

export interface StateEvent {
  state: string;
  message: string;
  timestamp: number;
}

// ========== EVENTOS ==========

export const TEFEvents = {
  STATUS: 'TEF_STATUS',
  RESULT: 'TEF_RESULT',
  ERROR: 'TEF_ERROR',
} as const;

// ========== API ==========

/**
 * Inicia una transacción de compra con el datáfono
 */
export const startPurchase = async (params: PurchaseParams): Promise<PurchaseResult> => {
  if (!isModuleAvailable || !CredibancoTef) {
    throw new Error('Módulo TEF no disponible. Asegúrate de compilar la app nativa.');
  }
  
  try {
    const result = await CredibancoTef.startPurchase(params);
    return result as PurchaseResult;
  } catch (error: any) {
    throw new Error(error.message || 'Error al iniciar compra');
  }
};

/**
 * Cancela la transacción actual
 */
export const cancelTransaction = async (): Promise<boolean> => {
  if (!isModuleAvailable || !CredibancoTef) {
    console.warn('Módulo TEF no disponible');
    return false;
  }
  
  try {
    return await CredibancoTef.cancelTransaction();
  } catch (error) {
    console.error('Error al cancelar transacción:', error);
    return false;
  }
};

/**
 * Verifica si el dispositivo USB está conectado
 */
export const checkUsbConnection = async (): Promise<boolean> => {
  if (!isModuleAvailable || !CredibancoTef) {
    console.warn('Módulo TEF no disponible');
    return false;
  }
  
  try {
    return await CredibancoTef.checkUsbConnection();
  } catch (error) {
    console.error('Error al verificar conexión USB:', error);
    return false;
  }
};

/**
 * Lista todos los dispositivos USB conectados
 */
export const listUsbDevices = async (): Promise<Array<{
  deviceName: string;
  vendorId: number;
  productId: number;
  vendorIdHex: string;
  productIdHex: string;
  deviceClass: string;
  interfaceCount: number;
  hasPermission: boolean;
}>> => {
  if (!isModuleAvailable || !CredibancoTef) {
    console.warn('Módulo TEF no disponible');
    return [];
  }
  
  try {
    return await CredibancoTef.listUsbDevices();
  } catch (error) {
    console.error('Error al listar dispositivos USB:', error);
    return [];
  }
};

/**
 * Solicita permisos USB para el datáfono
 */
export const requestUsbPermission = async (): Promise<boolean> => {
  if (!isModuleAvailable || !CredibancoTef) {
    console.warn('Módulo TEF no disponible');
    return false;
  }
  
  try {
    return await CredibancoTef.requestUsbPermission();
  } catch (error) {
    console.error('Error al solicitar permisos USB:', error);
    return false;
  }
};

/**
 * Desconecta el dispositivo USB
 */
export const disconnect = async (): Promise<boolean> => {
  if (!isModuleAvailable || !CredibancoTef) {
    console.warn('Módulo TEF no disponible');
    return false;
  }
  
  try {
    return await CredibancoTef.disconnect();
  } catch (error) {
    console.error('Error al desconectar:', error);
    return false;
  }
};

// ========== LISTENERS ==========

/**
 * Suscribe a eventos de estado del flujo de pago
 */
export const onStatusChange = (callback: (event: StateEvent) => void): EmitterSubscription => {
  if (!tefEmitter) {
    console.warn('TEF Emitter no disponible');
    return { remove: () => {} } as EmitterSubscription;
  }
  return tefEmitter.addListener(TEFEvents.STATUS, callback);
};

/**
 * Suscribe a eventos de resultado de pago
 */
export const onResult = (callback: (result: PurchaseResult) => void): EmitterSubscription => {
  if (!tefEmitter) {
    console.warn('TEF Emitter no disponible');
    return { remove: () => {} } as EmitterSubscription;
  }
  return tefEmitter.addListener(TEFEvents.RESULT, callback);
};

/**
 * Suscribe a eventos de error
 */
export const onError = (callback: (error: { code: string; message: string }) => void): EmitterSubscription => {
  if (!tefEmitter) {
    console.warn('TEF Emitter no disponible');
    return { remove: () => {} } as EmitterSubscription;
  }
  return tefEmitter.addListener(TEFEvents.ERROR, callback);
};

// ========== UTILIDADES ==========

/**
 * Convierte un monto en pesos a centavos
 */
export const toCents = (amount: number): number => {
  return Math.round(amount * 100);
};

/**
 * Convierte centavos a pesos
 */
export const toPesos = (cents: number): number => {
  return cents / 100;
};

/**
 * Formatea un monto en centavos a string con formato de moneda
 */
export const formatCurrency = (cents: number): string => {
  const pesos = toPesos(cents);
  return `$${pesos.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
};

/**
 * Verifica si un resultado es aprobado
 */
export const isApproved = (result: PurchaseResult): result is ApprovedResult => {
  return result.status === 'APPROVED';
};

/**
 * Verifica si un resultado es negado
 */
export const isDeclined = (result: PurchaseResult): result is DeclinedResult => {
  return result.status === 'DECLINED';
};

/**
 * Verifica si un resultado es error
 */
export const isError = (result: PurchaseResult): result is ErrorResult => {
  return result.status === 'ERROR';
};

/**
 * Verifica si un resultado es desconocido
 */
export const isUnknown = (result: PurchaseResult): result is UnknownResult => {
  return result.status === 'UNKNOWN';
};

/**
 * Obtiene mensaje legible del estado
 */
export const getStateMessage = (state: string): string => {
  const messages: Record<string, string> = {
    IDLE: 'Inactivo',
    CONNECTING: 'Conectando con datáfono...',
    SEND_INIT: 'Inicializando transacción...',
    WAIT_ACK_INIT: 'Esperando confirmación...',
    SEND_DATA: 'Enviando datos...',
    WAIT_ACK_DATA: 'Confirmando datos...',
    WAIT_RESULT: 'Esperando procesamiento...\nPor favor, inserte o acerque su tarjeta',
    COMPLETED: 'Transacción completada',
    FAILED: 'Transacción fallida',
    UNKNOWN: 'Estado desconocido',
    CANCELLED: 'Cancelada',
  };
  
  return messages[state] || state;
};

export default {
  startPurchase,
  cancelTransaction,
  checkUsbConnection,
  listUsbDevices,
  disconnect,
  onStatusChange,
  onResult,
  onError,
  toCents,
  toPesos,
  formatCurrency,
  isApproved,
  isDeclined,
  isError,
  isUnknown,
  getStateMessage,
  TEFEvents,
};
