import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import { analyticsService } from '../../src/services';
import {
  ResponsiveLayout,
  StatCard,
  Card,
  Button,
  LoadingSpinner,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(fpo)/dashboard', icon: '📊' },
  { label: 'Members', route: '/(fpo)/members', icon: '👥' },
  { label: 'Inventory', route: '/(fpo)/inventory', icon: '📦' },
  { label: 'Pools', route: '/(fpo)/pools', icon: '🍅' },
  { label: 'Revenue', route: '/(fpo)/revenue', icon: '💰' },
];

export default function FpoDashboard() {
  const { user } = useAuthStore();
  const { pools, fetchPools } = useDataStore();
  const [stats, setStats] = useState({ membersCount: 142, collectiveQty: 3400, activePools: 0, revenue: 124500 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFpo() {
      setLoading(true);
      await fetchPools();
      const res = await analyticsService.getRoleStats('fpo', user?.name || '');
      setStats(res as any);
      setLoading(false);
    }
    loadFpo();
  }, [user]);

  if (loading) {
    return <LoadingSpinner text="Loading FPO workspace..." />;
  }

  return (
    <ResponsiveLayout role="fpo" title={user?.name || 'FPO Hub'} navItems={NAV_ITEMS}>
      {/* Metrics Grid */}
      <View style={styles.metricsRow}>
        <StatCard label="Registered Members" value={stats.membersCount} unit="Farmers" />
        <StatCard label="Collective Inventory" value={stats.collectiveQty} unit="kg" />
      </View>
      <View style={styles.metricsRow}>
        <StatCard label="Active Pools" value={stats.activePools} />
        <StatCard label="Total Revenue (Split)" value={`₹${stats.revenue.toLocaleString()}`} />
      </View>

      <Text style={styles.sectionTitle}>Cooperative Tools</Text>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>👥 Member Sourcing Management</Text>
        <Text style={styles.cardDesc}>
          Register new smallholder farmers to the cooperative, log individual crop contributions, and verify payout allocations.
        </Text>
        <Button
          title="Manage Members"
          onPress={() => router.push('/(fpo)/members')}
          style={{ marginTop: 12 }}
        />
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>📦 Warehouse Cold Storage</Text>
        <Text style={styles.cardDesc}>
          Monitor current stocks inside the collective storage vault. Track temperature levels and remaining storage timelines.
        </Text>
        <Button
          title="Inspect Warehouse Stock"
          onPress={() => router.push('/(fpo)/inventory')}
          variant="outline"
          style={{ marginTop: 12 }}
        />
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginTop: 12,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  cardDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
});
