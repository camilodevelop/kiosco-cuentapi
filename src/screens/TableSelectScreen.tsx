import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { colors, spacing, fontSize, borderRadius } from '../theme';
import { Button } from '../components/Button';

type TableSelectScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'TableSelect'>;
type TableSelectScreenRouteProp = RouteProp<RootStackParamList, 'TableSelect'>;

interface TableSelectScreenProps {
  navigation: TableSelectScreenNavigationProp;
  route: TableSelectScreenRouteProp;
}

const tables = Array.from({ length: 20 }, (_, i) => (i + 1).toString());

export const TableSelectScreen: React.FC<TableSelectScreenProps> = ({ navigation, route }) => {
  const [selectedTable, setSelectedTable] = useState<string>('');

  const handleContinue = () => {
    if (selectedTable) {
      navigation.navigate('Menu', { 
        orderType: route.params.orderType,
        tableNumber: selectedTable 
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Selecciona tu Mesa</Text>
        <Text style={styles.subtitle}>Elige el número de mesa donde te encuentras</Text>
      </View>

      {/* Tables Grid */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {tables.map((table) => (
            <TouchableOpacity
              key={table}
              style={[
                styles.tableButton,
                selectedTable === table && styles.selectedTable,
              ]}
              onPress={() => setSelectedTable(table)}
              activeOpacity={0.7}
            >
              <Text style={styles.tableIcon}>🪑</Text>
              <Text
                style={[
                  styles.tableNumber,
                  selectedTable === table && styles.selectedTableNumber,
                ]}
              >
                Mesa {table}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          title="Continuar al Menú"
          onPress={handleContinue}
          disabled={!selectedTable}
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
    padding: spacing.xl,
    paddingTop: spacing.xxl + 20,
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
  scrollContent: {
    padding: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  tableButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  selectedTable: {
    borderColor: colors.red,
    backgroundColor: `${colors.red}20`,
  },
  tableIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  tableNumber: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
  },
  selectedTableNumber: {
    color: colors.red,
  },
  footer: {
    padding: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
