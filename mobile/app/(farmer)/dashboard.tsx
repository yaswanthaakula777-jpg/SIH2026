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
  Badge,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function FarmerDashboard() {
  const { user } = useAuthStore();
  const { produce, orders, pools, fetchProduce, fetchOrders, fetchPools } = useDataStore();
  const [stats, setStats] = useState({ produceQuantity: 0, activeOrders: 0, pendingPools: 0, earnings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      await Promise.all([fetchProduce(), fetchOrders(), fetchPools()]);
      const resStats = await analyticsService.getRoleStats('farmer', user?.name || 'Ravi Kumar');
      setStats(resStats as any);
      setLoading(false);
    }
    loadDashboard();
  }, [user]);

  if (loading) {
    return <LoadingSpinner text="Loading Farmer Workspace..." />;
  }

  // Filter high-risk produce
  const highRiskListings = produce.filter((p) => p.farmerName === user?.name && p.spoilageRisk > 70);

  return (
    <ResponsiveLayout role="farmer" title={`Namaste, ${user?.name}`} navItems={NAV_ITEMS}>
      {/* Metrics Row */}
      <View style={styles.metricsRow}>
        <StatCard label="Available Produce" value={stats.produceQuantity} unit="kg" />
        <StatCard label="Active Orders" value={stats.activeOrders} />
      </View>
      <View style={styles.metricsRow}>
        <StatCard label="Pending Pools" value={stats.pendingPools} />
        <StatCard
          label="This Month Earnings"
          value={`₹${stats.earnings.toLocaleString()}`}
          badge="Updated"
        />
      </View>

      {/* Spoilage Risk Warning Panel */}
      {highRiskListings.length > 0 ? (
        <Card style={styles.warningCard}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.warningTitle}>High Spoilage Alert</Text>
            <Text style={styles.warningDesc}>
              {highRiskListings[0].quantity} kg {highRiskListings[0].crop} is at high risk ({highRiskListings[0].spoilageRisk}/100).
            </Text>
            <Text style={styles.warningRecommendation}>
              Recommended action: Sell within 18 hours.
            </Text>
            <Button
              title="Optimize & Prioritize nearby buyers"
              onPress={() => router.push('/(farmer)/requirements')}
              variant="secondary"
              style={{ marginTop: 8, height: 36 }}
            />
          </View>
        </Card>
      ) : (
        <Card style={styles.greenWarningCard}>
          <Text style={{ fontSize: 24, marginRight: 12 }}>✅</Text>
          <View>
            <Text style={[styles.warningTitle, { color: COLORS.success }]}>Cold & Storage Health: Optimal</Text>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>No high spoilage risks detected currently.</Text>
          </View>
        </Card>
      )}

      {/* Active Quick Links */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <Button
          style={styles.actionBtn}
          title="🌾 List Produce"
          onPress={() => router.push('/(farmer)/add-produce')}
        />
        <Button
          style={styles.actionBtn}
          title="📈 Price Trends"
          onPress={() => router.push('/(farmer)/forecast')}
          variant="outline"
        />
      </View>

      {/* Spoilage Analytics Shortcut */}
      <Card
        style={{ marginTop: 8 }}
        onPress={() => router.push('/(farmer)/spoilage')}
      >
        <View style={styles.spoilageRow}>
          <View>
            <Text style={styles.spoilageTitle}>🌡️ Real-Time Spoilage Index</Text>
            <Text style={styles.spoilageSubtitle}>
              Check remaining shelf life and harvest telemetry.
            </Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </View>
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  warningCard: {
    borderColor: COLORS.error,
    borderLeftWidth: 6,
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.errorLight,
    padding: 16,
    marginVertical: 12,
  },
  warningIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.error,
  },
  warningDesc: {
    fontSize: 13,
    color: COLORS.text,
    marginTop: 4,
  },
  warningRecommendation: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    marginTop: 2,
  },
  greenWarningCard: {
    borderColor: COLORS.success,
    borderLeftWidth: 6,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successLight,
    padding: 16,
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginTop: 16,
    marginBottom: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: 4,
  },
  spoilageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spoilageTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  spoilageSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  arrow: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});
