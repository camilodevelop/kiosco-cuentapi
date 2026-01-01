import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ size = 'md' }) => {
  const sizes = {
    sm: 80,
    md: 140,
    lg: 200,
  };

  const logoSize = sizes[size];

  // Por ahora usamos el logo guardado localmente
  // Cuando tengas la imagen, reemplaza require con la ruta correcta
  return (
    <View style={styles.container}>
      <View style={[styles.logoContainer, { width: logoSize, height: logoSize }]}>
        {/* Círculo negro de fondo con el logo */}
        <View style={styles.circle}>
          <Image
            source={require('../assets/logo-sushi.png')}
            style={[styles.image, { width: logoSize, height: logoSize }]}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
