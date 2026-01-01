# 🍣 Kiosco Sushi Mobile - React Native

Aplicación móvil de kiosco de sushi desarrollada con React Native y Expo.

## 📱 Características

- ✅ Pantalla de bienvenida con selección de tipo de orden (comer aquí / para llevar)
- ✅ Selección de mesa para pedidos en el restaurante
- ✅ Menú categorizado con productos
- ✅ Vista detallada de productos con personalización
- ✅ Carrito de compras con gestión de cantidades
- ✅ Sistema de pago con múltiples métodos
- ✅ Pantalla de confirmación de pedido
- ✅ Seguimiento de estado del pedido en tiempo real
- ✅ Diseño responsivo y moderno
- ✅ Animaciones fluidas

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm start

# Ejecutar en iOS
npm run ios

# Ejecutar en Android
npm run android

# Ejecutar en Web
npm run web
```

## 📦 Tecnologías Utilizadas

- **React Native** - Framework de desarrollo móvil
- **Expo** - Plataforma de desarrollo
- **TypeScript** - Tipado estático
- **React Navigation** - Navegación entre pantallas
- **Context API** - Gestión de estado del carrito

## 📁 Estructura del Proyecto

```
src/
├── assets/           # Imágenes y recursos
├── components/       # Componentes reutilizables
│   ├── Button.tsx
│   ├── CategoryChip.tsx
│   ├── ProductCard.tsx
│   └── QuantitySelector.tsx
├── context/          # Context providers
│   └── CartContext.tsx
├── data/             # Datos estáticos
│   └── menuData.ts
├── navigation/       # Configuración de navegación
│   └── AppNavigator.tsx
├── screens/          # Pantallas de la app
│   ├── WelcomeScreen.tsx
│   ├── TableSelectScreen.tsx
│   ├── MenuScreen.tsx
│   ├── ProductDetailScreen.tsx
│   ├── CartScreen.tsx
│   ├── PaymentScreen.tsx
│   ├── ConfirmationScreen.tsx
│   └── OrderStatusScreen.tsx
├── types/            # Definiciones de tipos
│   └── index.ts
└── theme.ts          # Colores y estilos globales
```

## 🎨 Tema y Estilos

La aplicación utiliza un tema oscuro elegante con:
- Color principal: Dorado (#d4af37)
- Fondo: Negro profundo (#0a0a0a)
- Cards: Gris oscuro (#1a1a1a)
- Bordes: Gris (#2a2a2a)

## 🔄 Flujo de la Aplicación

1. **Bienvenida** → Usuario selecciona tipo de orden
2. **Selección de Mesa** → (Solo para "comer aquí")
3. **Menú** → Explorar productos por categorías
4. **Detalle de Producto** → Ver información y personalizar
5. **Carrito** → Revisar y ajustar orden
6. **Pago** → Seleccionar método de pago
7. **Confirmación** → Ver número de orden
8. **Estado** → Seguimiento en tiempo real

## 📝 Notas Importantes

- Las imágenes de los productos deben estar en `src/assets/`
- Los datos del menú se pueden modificar en `src/data/menuData.ts`
- Los colores del tema se pueden ajustar en `src/theme.ts`
- El estado del pedido simula progreso automático cada 5 segundos

## 🛠️ Personalización

### Agregar nuevos productos:

Edita `src/data/menuData.ts` y añade objetos MenuItem al array `menuItems`.

### Cambiar colores:

Modifica `src/theme.ts` con tus colores preferidos.

### Agregar nuevas pantallas:

1. Crea el componente en `src/screens/`
2. Añade el tipo en `src/types/index.ts`
3. Registra la ruta en `src/navigation/AppNavigator.tsx`

## 📱 Compilación para Producción

```bash
# Build para Android
eas build --platform android

# Build para iOS
eas build --platform ios

# Build para ambas plataformas
eas build --platform all
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👥 Autor

Desarrollado para Sakura Sushi Bar
