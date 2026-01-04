# RESUMEN EXACTO DEL PROTOCOLO TEF II - TRANSACCIÓN DE COMPRA

Extraído del documento: **documentacion-datafono.pdf** (337 páginas)

---

## 1. ESTRUCTURA DE TRAMA (Página 10)

### Formato General:
```
| STX | MENSAJE | ETX | LRC |
| 1 Byte | VARIABLE | 1 Byte | 1 Byte |
```

### Valores de Control:
- **STX**: `0x02` (02h) - Carácter de inicio de transmisión
- **ETX**: `0x03` (03h) - Carácter de final de transmisión
- **LRC**: Se calcula mediante **XOR** de todos los bytes **después del STX (sin incluir) hasta el ETX (incluido)**

### Cálculo del LRC (Página 21):
```c
int calcularLRC(unsigned char *pi_sTrama, int pi_iLongitud) {
    int vl_iLRC, i;
    
    vl_iLRC = (int) pi_sTrama[0];
    for(i = 1; i < pi_iLongitud; i++) {
        vl_iLRC = vl_iLRC ^ pi_sTrama[i];
    }
    
    return(vl_iLRC);
}
```
**Nota**: El LRC se calcula desde la **Longitud del Mensaje** hasta el **ETX (incluido)**

---

## 2. PRESENTATION HEADER (PH) PARA COMPRA (Páginas 24, 28)

### Para Transacción de COMPRA:
- **Código PH**: `31 30 30 30 20 20 30` (en ASCII: "1000   0")
- **Longitud**: 7 bytes
- **Formato**: ASCII

---

## 3. ESTRUCTURA COMPLETA DEL MENSAJE - PUERTO SERIAL (Página 16)

### MENSAJE CAJA → DATÁFONO (INICIO):

**Ejemplo completo**:
```
02 00 17 36 30 30 30 30 30 30 30 30 30 31 30 30 30 20 20 30 03 23
```

**Desglose**:
- `02`: Inicio del Mensaje (STX)
- `00 17`: Longitud del Mensaje (23 bytes en hexadecimal)
- `36 30 30 30 30 30 30 30 30 30`: Transport Header (10 bytes ASCII: "6000000000")
- `31 30 30 30 20 20 30`: Presentation Header (7 bytes ASCII: "1000  0")
- `03`: Fin del Mensaje (ETX)
- `23`: LRC

---

## 4. CAMPOS OBLIGATORIOS PARA REQUEST DE COMPRA (Páginas 30-31)

### Mensaje Completo de Datos de Compra:

```
02 01 49 36 30 30 30 30 30 30 30 30 30 31 30 30 30 30 30 30 1C ...
```

### Estructura de Campos:
- `02`: STX
- `01 49`: Longitud total del mensaje (329 bytes)
- `36 30 30 30 30 30 30 30 30 30`: Transport Header
- `31 30 30 30 30 30 30`: Presentation Header
- `1C`: Separador de Datos (0x1C)

### CAMPOS OBLIGATORIOS:

#### **Tipo 40**: Valor Total Compra
- **Formato**: `34 30 00 0C` (Tipo de Dato 40)
- **Longitud**: 12 bytes
- **Tipo**: Numérico
- **Ejemplo**: `30 30 30 30 30 30 30 31 30 30 30 30` = "000000010000"
- **Descripción**: Monto en centavos (ej: 10000 = $100.00)

#### **Tipo 41**: Valor IVA
- **Formato**: `34 31 00 0C` (Tipo de Dato 41)
- **Longitud**: 12 bytes
- **Tipo**: Numérico
- **Ejemplo**: `30 30 30 30 30 30 30 30 31 33 37 39` = "000000001379"
- **Padding**: Relleno con ceros a la izquierda

#### **Tipo 42**: Número de Caja
- **Formato**: `34 32 00 0A` (Tipo de Dato 42)
- **Longitud**: 10 bytes
- **Tipo**: Alfanumérico
- **Ejemplo**: `30 30 31 20 20 20 20 20 20 20` = "001       "
- **Padding**: Relleno con espacios (0x20) a la derecha

#### **Tipo 53**: Número de Transacción
- **Formato**: `35 33 00 0A` (Tipo de Dato 53)
- **Longitud**: 10 bytes
- **Tipo**: Alfanumérico
- **Ejemplo**: `41 31 30 32 38 33 37 42 20 20` = "A102837B  "
- **Padding**: Relleno con espacios a la derecha

#### **Tipo 81**: Propina o Cash Back
- **Formato**: `38 31 00 0C` (Tipo de Dato 81)
- **Longitud**: 12 bytes
- **Tipo**: Numérico
- **Ejemplo**: `30 30 30 30 30 30 30 30 30 30 30 30` = "000000000000"
- **Nota**: Enviar en ceros si no aplica

#### **Tipo 82**: Valor IAC
- **Formato**: `38 32 00 0C` (Tipo de Dato 82)
- **Longitud**: 12 bytes
- **Tipo**: Numérico
- **Ejemplo**: `30 30 30 30 30 30 30 30 30 31 30 30` = "000000000100"

#### **Tipo 83**: Identificación del Cajero
- **Formato**: `38 33 00 0C` (Tipo de Dato 83)
- **Longitud**: 12 bytes
- **Tipo**: Alfanumérico
- **Ejemplo**: `30 30 30 30 30 30 4F 53 43 52 4F 4D` = "000000OSCROM"

#### **Tipo 84**: Filler (Uso Futuro)
- **Formato**: `38 34 00 0C` (Tipo de Dato 84)
- **Longitud**: 12 bytes
- **Tipo**: Numérico
- **Ejemplo**: `30 30 30 30 30 30 30 30 30 30 30 30` = "000000000000"

---

## 5. FORMATO DEL MONTO (Página 30)

### Especificaciones:
- **Monto en centavos**: SÍ, multiplicar por 100
- **Longitud**: 12 bytes
- **Formato**: Numérico ASCII
- **Padding**: Ceros a la izquierda

### Ejemplos:
- $100.00 → `000000010000` (10000 centavos)
- $13.79 (IVA) → `000000001379` (1379 centavos)

---

## 6. ACK (ACKNOWLEDGMENT) (Páginas 16, 18, 21)

### Especificaciones:
- **Valor**: `0x06` (06h)
- **Cuándo se envía**: Como respuesta a cada trama recibida
- **Cuándo se espera**: Después de enviar cualquier trama

### Comportamiento:
- El ACK puede venir **pegado o separado** de otras tramas
- Debe enviarse como confirmación de recepción
- En TCP-IP debe enviarse independiente (Página 20)

### Ejemplo Puerto Serial:
```
06
```

### Ejemplo TCP-IP (Página 20):
```
00 01 06
```
Donde `00 01` es la longitud del paquete (1 byte) en hexadecimal.

---

## 7. TIMEOUTS (Página 15)

### Especificación:
- **Timeout Mínimo**: **60 segundos**
- **Recomendación**: El timeout de la caja para esperar la respuesta del datáfono debe ser de **mínimo 60 segundos**

---

## 8. RESPUESTA DE COMPRA (Páginas 32-34)

### Mensaje Completo de Respuesta:
```
02 02 94 36 30 30 30 30 30 30 30 30 30 31 32 30 30 30 30 30 1C 30 31 00 06 39 31 37 31 30 37 ...
```

### Estructura:
- `02`: STX
- `02 94`: Longitud del mensaje (660 bytes)
- `36 30 30 30 30 30 30 30 30 30`: Transport Header
- `31 32 30 30 30 30 30`: Presentation Header de respuesta

### CAMPOS DE RESPUESTA:

#### **Tipo 01**: Código de Autorización
- **Formato**: `30 31 00 06`
- **Longitud**: 6 bytes
- **Ejemplo**: `39 31 37 31 30 37` = "917107"

#### **Tipo 40**: Valor Total Compra (echo)
- **Formato**: `34 30 00 0C`
- **Longitud**: 12 bytes
- **Ejemplo**: `30 30 30 30 30 30 30 31 30 30 30 30` = "000000010000"

#### **Tipo 41**: Valor IVA (echo)
- **Formato**: `34 31 00 0C`
- **Longitud**: 12 bytes

#### **Tipo 42**: Número de Caja (echo)
- **Formato**: `34 32 00 0A`
- **Longitud**: 10 bytes

#### **Tipo 43**: Número de Recibo
- **Formato**: `34 33 00 06`
- **Longitud**: 6 bytes
- **Ejemplo**: `30 30 30 30 31 30` = "000010"

#### **Tipo 44**: RRN (Retrieval Reference Number)
- **Formato**: `34 34 00 06`
- **Longitud**: 6 bytes
- **Ejemplo**: `30 30 30 30 31 30` = "000010"

#### **Tipo 45**: Número de Terminal
- **Formato**: `34 35 00 08`
- **Longitud**: 8 bytes
- **Ejemplo**: `30 30 30 43 31 34 30 30` = "000C1400"

#### **Tipo 46**: Fecha de Transacción
- **Formato**: `34 36 00 06`
- **Longitud**: 6 bytes (AAMMDD)
- **Ejemplo**: `31 35 30 33 32 30` = "150320" (20 de marzo de 2015)

#### **Tipo 47**: Hora de Transacción
- **Formato**: `34 37 00 04`
- **Longitud**: 4 bytes (HHMM)
- **Ejemplo**: `31 31 34 32` = "1142" (11:42)

#### **Tipo 48**: CÓDIGO DE RESPUESTA ⭐
- **Formato**: `34 38 00 02`
- **Longitud**: 2 bytes
- **Tipo**: Numérico
- **Valores posibles**:
  - `30 30` = "00" → **Transacción APROBADA**
  - `XX` (cualquier otro) → **Transacción NEGADA o CANCELADA**
  - `39 39` = "99" → **Problemas de COMUNICACIÓN**

#### **Tipo 49**: Franquicia
- **Formato**: `34 39 00 0A`
- **Longitud**: 10 bytes
- **Ejemplo**: `56 49 53 41 20 20 20 20 20 20` = "VISA      "

#### **Tipo 51**: Número de Cuotas
- **Formato**: `35 31 00 02`
- **Longitud**: 2 bytes
- **Ejemplo**: `43 52` = "CR" (Corriente)

#### **Tipo 54**: Últimos 4 Dígitos de Tarjeta
- **Formato**: `35 34 00 04`
- **Longitud**: 4 bytes
- **Ejemplo**: `34 36 32 37` = "4627"

#### **Tipo 75**: BIN de la Tarjeta
- **Formato**: `37 35 00 06`
- **Longitud**: 6 bytes
- **Ejemplo**: `34 30 30 35 35 38` = "400558"

#### **Tipo 76**: Fecha de Vencimiento
- **Formato**: `37 36 00 04`
- **Longitud**: 4 bytes (AAMM)
- **Ejemplo**: `31 35 31 32` = "1512" (Diciembre de 2015)

#### **Tipo 77**: Código Único del Comercio
- **Formato**: `37 37 00 17`
- **Longitud**: 23 bytes
- **Ejemplo**: `30 31 30 38 32 39 37 37 38 ...` = "010829778..."

#### **Tipo 78**: Dirección del Comercio
- **Formato**: `37 38 00 17`
- **Longitud**: 23 bytes

#### **Tipo 79**: Código adicional
- **Formato**: `37 39 00 02`
- **Longitud**: 2 bytes

#### **Tipo 85**: Campo adicional
- **Formato**: `38 35 00 0C`
- **Longitud**: 12 bytes

#### **Tipo 86**: Campo adicional
- **Formato**: `38 36 00 0C`
- **Longitud**: 12 bytes

---

## 9. CONFIGURACIÓN USB/SERIAL (Página 11)

### Puerto Serial (COM/DB9):
- **Velocidad**: 9600 bps
- **Bits de datos**: 8
- **Paridad**: N (None)
- **Bits de parada**: 1

### Requisitos del Sistema:
- Sistema Operativo: Multiplataforma
- Memoria RAM: 128 MB o superior
- Procesador: Pentium a 300 MHz o superior
- Puerto Serial (DB9 o COM) o Conexión IP disponible

### Validación de Comunicación:
Se recomienda usar **Putty** o **Hyperterminal** para validar la comunicación del puerto serial antes de integrar.

---

## 10. FLUJO DE COMUNICACIÓN (Páginas 9, 26)

### ¿Quién Inicia?
**LA CAJA** inicia la comunicación hacia el datáfono.

### Esquema TEF II:
El datáfono queda en **modo escucha** al habilitar "Mi punto de venta → Conexión a caja" en el menú.

### Secuencia de Mensajes para COMPRA:

1. **CAJA → DATÁFONO**: Envía mensaje inicial con Presentation Header (PH = 1000  0)
2. **DATÁFONO → CAJA**: Responde con ACK (06)
3. **CAJA → DATÁFONO**: Recibe ACK
4. **[Usuario desliza/inserta tarjeta]**
5. **DATÁFONO → CAJA**: Envía Serial y/o PAN (Tipos 95 y 96) si está configurado
6. **CAJA → DATÁFONO**: Responde con ACK
7. **CAJA → DATÁFONO**: Envía datos completos de la transacción (Tipos 40, 41, 42, 53, 81, 82, 83, 84)
8. **DATÁFONO → CAJA**: Responde con ACK
9. **[Datáfono procesa transacción - autorización]**
10. **DATÁFONO → CAJA**: Envía respuesta completa con todos los campos (Tipos 01, 40-51, 54, 75-79, 85, 86)
11. **CAJA → DATÁFONO**: Responde con ACK final
12. **CAJA**: Valida el **Tipo 48** (Código de Respuesta)
    - "00" = Aprobada
    - "XX" = Negada/Cancelada
    - "99" = Error de comunicación

---

## 11. COMUNICACIÓN TCP-IP (Página 20)

### Diferencia Principal:
En TCP-IP es necesario **anticipar la longitud del paquete** antes del envío de la trama normal.

### Formato:
```
| Longitud (2 bytes) | STX | MENSAJE | ETX | LRC |
```

### Ejemplo:
Si la trama tiene 22 bytes (0x16 en hexadecimal):
```
00 16 02 00 17 36 30 30 30 30 30 30 30 30 30 31 30 30 30 20 20 30 03 23
```

### ACK en TCP-IP:
```
00 01 06
```
Donde `00 01` = longitud de 1 byte, `06` = ACK

### Consideraciones TCP-IP:
- Al inicio de la trama enviar la longitud total en hexadecimal (2 bytes)
- El ACK debe enviarse **independiente** de la trama con datos
- El ACK también debe responderse **por separado** al confirmar la trama

---

## 12. NOTAS IMPORTANTES (Páginas 21, 23)

### Manejo del ACK:
En todos los flujos de mensajería, como respuesta a la trama enviada por el datáfono debe enviarse un ACK (06). Este número puede venir **seguido o aparte** de la trama, tanto desde la caja como desde el datáfono.

### Base de Devolución:
Ya no es necesario informar la Base de Devolución del IVA. Los comercios no deben calcular este campo, enviarlo vacío o en cero.

### Validación de Campos:
La Caja Registradora debe validar y garantizar la integridad de los datos que transmita al POS. El POS recibirá la información sin validaciones previas y la transmitirá para su autorización.

### Separador de Campos:
- **Valor**: `0x1C` (1C en hexadecimal)
- Se utiliza para separar cada campo en la trama

---

## RESUMEN DE BYTES CLAVE

| Elemento | Valor Hexadecimal | Valor ASCII | Descripción |
|----------|-------------------|-------------|-------------|
| STX | `0x02` | - | Inicio de trama |
| ETX | `0x03` | - | Fin de trama |
| ACK | `0x06` | - | Confirmación |
| Separador | `0x1C` | - | Separador de campos |
| Space | `0x20` | " " | Espacio (padding) |
| PH Compra | `31 30 30 30 20 20 30` | "1000  0" | Presentation Header |
| Aprobada | `30 30` | "00" | Código respuesta OK |
| Negada | `XX` | "XX" | Cualquier otro código |
| Error Com | `39 39` | "99" | Error comunicación |

---

## EJEMPLO COMPLETO DE TRANSACCIÓN

### 1. Inicio (Caja → Datáfono):
```
02 00 17 36 30 30 30 30 30 30 30 30 30 31 30 30 30 20 20 30 03 23
STX [Longitud] [Transport Header] [PH: 1000  0] ETX LRC
```

### 2. ACK (Datáfono → Caja):
```
06
```

### 3. Datos de Transacción (Caja → Datáfono):
```
02 01 49 36 30 30 30 30 30 30 30 30 30 31 30 30 30 30 30 30 1C
[Tipo 40: Monto] 1C [Tipo 41: IVA] 1C [Tipo 42: Caja] ...
03 [LRC]
```

### 4. ACK (Datáfono → Caja):
```
06
```

### 5. Respuesta (Datáfono → Caja):
```
02 02 94 36 30 30 30 30 30 30 30 30 30 31 32 30 30 30 30 30 1C
[Tipo 01: Auth] 1C [Tipo 48: Código] 1C [Otros campos] ...
03 [LRC]
```

### 6. ACK Final (Caja → Datáfono):
```
06
```

---

**Documento generado desde**: documentacion-datafono.pdf  
**Total de páginas del documento**: 337  
**Páginas principales consultadas**: 2, 9, 10, 11, 15, 16, 20, 21, 22, 23, 24, 26, 28, 29, 30, 31, 32, 33, 34
