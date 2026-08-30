import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveLayout, Card, Badge, SpoilageBadge } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(fpo)/dashboard', icon: '📊' },
  { label: 'Members', route: '/(fpo)/members', icon: '👥' },
  { label: 'Inventory', route: '/(fpo)/inventory', icon: '📦' },
  { label: 'Pools', route: '/(fpo)/pools', icon: '🍅' },
  { label: 'Revenue', route: '/(fpo)/revenue', icon: '💰' },
];

export default function FpoInventoryScreen() {
  const stocks = [
    { crop: 'Tomatoes', qty: 1500, unit: 'kg', grade: 'A', temp: '12°C', humidity: '85%', risk: 12, storageLife: '4 Days left' },
    { crop: 'Onions', qty: 1900, unit: 'kg', grade: 'A', temp: '22°C', humidity: '60%', risk: 8, storageLife: '20 Days left' },
  ];

  return (
    <ResponsiveLayout role="fpo" title="Collective Storage" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Warehouse Stocks</Text>
      <Text style={styles.subtitle}>
        Cooperative warehouse cold storage tracking. Monitor remaining storage life indicators.
      </Text>

      {stocks.map((s, idx) => (
        <Card key={idx} style={styles.stockCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cropTitle}>📦 {s.crop} (Grade {s.grade})</Text>
            <Badge label={s.storageLife} status="success" />
          </View>

          <Text style={styles.qty}>
            {s.qty} <Text style={{ fontSize: 14, fontWeight: 'normal' }}>{s.unit} in Vault</Text>
          </Text>

          <View style={styles.divider} />

          <View style={styles.telemetryGrid}>
            <View style={styles.telemetryItem}>
              <Text style={styles.telLabel}>Vault Temperature</Text>
              <Text style={styles.telVal}>{s.temp}</Text>
            </View>
            <View style={styles.telemetryItem}>
              <Text style={styles.telLabel}>Vault Humidity</Text>
              <Text style={styles.telVal}>{s.humidity}</Text>
            </View>
          </View>

          <View style={styles.divider} />
          <View style={styles.footerRow}>
            <Text style={styles.footerLabel}>Spoilage Risk index:</Text>
            <SpoilageBadge score={s.risk} />
          </View>
        </Card>
      ))}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  stockCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cropTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  qty: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  divider: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  telemetryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  telemetryItem: {
    flex: 1,
  },
  telLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  telVal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});
