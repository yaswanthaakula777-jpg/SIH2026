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
  MatchScore,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function BuyerDashboard() {
  const { user } = useAuthStore();
  const { requirements, orders, fetchRequirements, fetchOrders } = useDataStore();
  const [stats, setStats] = useState({ activeRequirements: 0, currentOrders: 0, procurementSavings: 0, estimatedTotal: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBuyer() {
      setLoading(true);
      await Promise.all([fetchRequirements(), fetchOrders()]);
      const resStats = await analyticsService.getRoleStats('buyer', user?.name || 'Hotel ABC');
      setStats(resStats as any);
      setLoading(false);
    }
    loadBuyer();
  }, [user]);

  if (loading) {
    return <LoadingSpinner text="Loading Buyer Dashboard..." />;
  }

  const activeReq = requirements.find((r) => r.status === 'active');

  return (
    <ResponsiveLayout role="buyer" title={`Welcome, ${user?.name}`} navItems={NAV_ITEMS}>
      {/* Metrics Row */}
      <View style={styles.metricsRow}>
        <StatCard label="Active Requirements" value={stats.activeRequirements} />
        <StatCard label="Current Orders" value={stats.currentOrders} />
      </View>
      <View style={styles.metricsRow}>
        <StatCard label="Procurement Savings" value={`₹${stats.procurementSavings.toLocaleString()}`} badge="Saved" badgeColor={COLORS.success} />
        <StatCard label="Est. Total Procurement" value={`₹${stats.estimatedTotal.toLocaleString()}`} />
      </View>

      {/* Matching engine dashboard panel */}
      {activeReq ? (
        <Card style={styles.matchPanel}>
          <View style={styles.matchHeader}>
            <View>
              <Text style={styles.matchSubtitle}>ACTIVE REQUIREMENT</Text>
              <Text style={styles.matchTitle}>
                {activeReq.crop} — {activeReq.quantity} {activeReq.unit} (Grade {activeReq.grade})
              </Text>
            </View>
            <MatchScore score={94} />
          </View>
          <View style={styles.divider} />
          <Text style={styles.matchDescription}>
            FarmFresh Optimization Engine has computed a combination plan of 3 local farmers (Ravi, Suresh, Gopal) to fulfill 100% of your requirement at the lowest transit and spoilage cost.
          </Text>
          <View style={styles.btnRow}>
            <Button
              title="View Smart Recommendations"
              onPress={() => router.push({
                pathname: '/(buyer)/recommendations',
                params: { reqId: activeReq.id }
              })}
              variant="secondary"
              style={{ flex: 1, marginRight: 8, height: 40 }}
            />
            <Button
              title="Compare Suppliers"
              onPress={() => router.push({
                pathname: '/(buyer)/comparison',
                params: { reqId: activeReq.id }
              })}
              variant="outline"
              style={{ flex: 1, height: 40 }}
            />
          </View>
        </Card>
      ) : (
        <Card style={styles.emptyMatchPanel}>
          <Text style={{ fontSize: 24, marginBottom: 8 }}>📋</Text>
          <Text style={styles.emptyMatchTitle}>No active crop requirements</Text>
          <Text style={styles.emptyMatchSub}>
            Submit a crop requirement and our engine will find the best supply pools and transporters.
          </Text>
          <Button
            title="Create Sourcing Requirement"
            onPress={() => router.push('/(buyer)/create-requirement')}
            style={{ marginTop: 12, height: 40 }}
          />
        </Card>
      )}

      {/* Active Quick Links */}
      <Text style={styles.sectionTitle}>Procurement Tools</Text>
      <View style={styles.quickActions}>
        <Button
          style={styles.actionBtn}
          title="🛒 Browse Marketplace"
          onPress={() => router.push('/(buyer)/marketplace')}
        />
        <Button
          style={styles.actionBtn}
          title="⚡ Live Auctions"
          onPress={() => router.push('/(buyer)/auctions')}
          variant="outline"
        />
      </View>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  matchPanel: {
    borderLeftWidth: 6,
    borderLeftColor: COLORS.primary,
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 12,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  matchSubtitle: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },
  matchTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  matchDescription: {
    fontSize: 12,
    color: COLORS.text,
    lineHeight: 18,
    marginBottom: 12,
  },
  btnRow: {
    flexDirection: 'row',
  },
  emptyMatchPanel: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  emptyMatchTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  emptyMatchSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    maxWidth: 300,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginTop: 12,
    marginBottom: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: 4,
  },
});
