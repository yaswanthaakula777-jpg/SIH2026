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
  { label: 'Dashboard', route: '/(admin)/dashboard', icon: '📊' },
  { label: 'Users', route: '/(admin)/users', icon: '👥' },
  { label: 'Orders', route: '/(admin)/orders', icon: '📦' },
  { label: 'Disputes', route: '/(admin)/disputes', icon: '⚖️' },
];

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const { fetchOrders, fetchJobs, fetchAuctions } = useDataStore();
  const [stats, setStats] = useState({ users: 0, activeOrders: 0, activeAuctions: 0, jobs: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAdmin() {
      setLoading(true);
      await Promise.all([fetchOrders(), fetchJobs(), fetchAuctions()]);
      const res = await analyticsService.getAdminStats();
      setStats(res);
      setLoading(false);
    }
    loadAdmin();
  }, [user]);

  if (loading) {
    return <LoadingSpinner text="Initializing Administrator Dashboard..." />;
  }

  return (
    <ResponsiveLayout role="admin" title="Admin Hub" navItems={NAV_ITEMS}>
      {/* Admin Stats Grid */}
      <View style={styles.metricsRow}>
        <StatCard label="Total Platform Users" value={stats.users} unit="Members" />
        <StatCard label="Active Orders" value={stats.activeOrders} />
      </View>
      <View style={styles.metricsRow}>
        <StatCard label="Ongoing Shipments" value={stats.jobs} />
        <StatCard label="Active Auctions" value={stats.activeAuctions} />
      </View>

      <Text style={styles.sectionTitle}>Escrow & Logistics Arbitration</Text>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>⚖️ Escrow Disputes Panel</Text>
        <Text style={styles.cardDesc}>
          Arbitrate claims regarding spoilage telemetry mismatches or load weight differences reported by buyers upon delivery receipt.
        </Text>
        <Button
          title="Arbitrate Active Disputes"
          onPress={() => router.push('/(admin)/disputes')}
          variant="secondary"
          style={{ marginTop: 12 }}
        />
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>👥 System Accounts Manager</Text>
        <Text style={styles.cardDesc}>
          Verify new agricultural actors (Farmers, Transporters, FPOs) or suspend accounts breaching safety standards.
        </Text>
        <Button
          title="Manage User Database"
          onPress={() => router.push('/(admin)/users')}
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
