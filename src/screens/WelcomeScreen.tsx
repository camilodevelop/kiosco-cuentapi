import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';

type WelcomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

interface WelcomeScreenProps {
  navigation: WelcomeScreenNavigationProp;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const handleStart = (type: 'dine-in' | 'takeout') => {
    if (type === 'dine-in') {
      navigation.navigate('TableSelect', { orderType: type });
    } else {
      navigation.navigate('Menu', { orderType: type });
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/hero-sushh.jpg')}
        style={styles.background}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.8)', 'rgba(0,0,0,0.95)']}
          style={styles.gradient}
        >
          <View style={styles.content}>
            {/* Logo Oficial */}
            <View style={styles.logoContainer}>
              <Logo size="lg" />
            </View>

            {/* Welcome Text */}
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeTitle}>Bienvenido</Text>
              <Text style={styles.welcomeText}>
                Toca para comenzar tu experiencia gastronómica
              </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonsContainer}>
              <Button
                title="🍽️ Comer Aquí"
                onPress={() => handleStart('dine-in')}
                variant="primary"
                size="lg"
                style={styles.button}
              />
              <Button
                title="🥡 Para Llevar"
                onPress={() => handleStart('takeout')}
                variant="outline"
                size="lg"
                style={styles.button}
              />
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  background: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl * 1.5,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  welcomeTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  welcomeText: {
    fontSize: fontSize.lg,
    color: colors.muted,
    textAlign: 'center',
    maxWidth: 300,
  },
  buttonsContainer: {
    width: '100%',
    maxWidth: 400,
    gap: spacing.md,
  },
  button: {
    width: '100%',
  },
});
