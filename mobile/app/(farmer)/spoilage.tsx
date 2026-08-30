import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ResponsiveLayout, Card, SpoilageBadge } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function SpoilageScreen() {
  return (
    <ResponsiveLayout role="farmer" title="Spoilage Diagnostics" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Shelf-Life & Telemetry Analytics</Text>
      <Text style={styles.subtitle}>
        Real-time spoilage estimates calculated from harvest age, storage conditions, and optimized transit schedules.
      </Text>

      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cropTitle}>🍅 Grade A Tomatoes</Text>
          <SpoilageBadge score={78} />
        </View>

        <Text style={styles.remainingVal}>~18 Hours Remaining</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionHeader}>Spoilage Risk Parameters</Text>

        <View style={styles.factorRow}>
          <Text style={styles.factorLabel}>Harvest Age</Text>
          <Text style={[styles.factorVal, { color: COLORS.error }]}>High (Harvested 36h ago)</Text>
        </View>
        <View style={styles.factorRow}>
          <Text style={styles.factorLabel}>Storage Temperature</Text>
          <Text style={[styles.factorVal, { color: COLORS.warning }]}>Medium (24°C - Shade)</Text>
        </View>
        <View style={styles.factorRow}>
          <Text style={styles.factorLabel}>Estimated Transit Duration</Text>
          <Text style={[styles.factorVal, { color: COLORS.warning }]}>Medium (2.5 Hours)</Text>
        </View>
        <View style={styles.factorRow}>
          <Text style={styles.factorLabel}>Transit Humidity</Text>
          <Text style={[styles.factorVal, { color: COLORS.success }]}>Optimal (65%)</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionHeader}>💡 Recommended Dispatch Action</Text>
        <View style={styles.recommendationBox}>
          <Text style={styles.recommendationText}>
            Prioritize this listing for nearby buyers (within 80km radius). If combined in a collective pool, ensure shipping departure occurs before tomorrow 06:00 AM to safeguard grade standards.
          </Text>
        </View>
      </Card>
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
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cropTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  remainingVal: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.error,
    marginTop: 12,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 12,
  },
  factorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  factorLabel: {
    fontSize: 13,
    color: COLORS.text,
  },
  factorVal: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  recommendationBox: {
    backgroundColor: COLORS.warningLight,
    borderRadius: 8,
    padding: 12,
    marginTop: 4,
  },
  recommendationText: {
    fontSize: 12,
    color: COLORS.warning,
    lineHeight: 18,
    fontWeight: '500',
  },
});
