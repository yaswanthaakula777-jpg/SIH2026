import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveLayout, Card, StatCard } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(fpo)/dashboard', icon: '📊' },
  { label: 'Members', route: '/(fpo)/members', icon: '👥' },
  { label: 'Inventory', route: '/(fpo)/inventory', icon: '📦' },
  { label: 'Pools', route: '/(fpo)/pools', icon: '🍅' },
  { label: 'Revenue', route: '/(fpo)/revenue', icon: '💰' },
];

export default function FpoRevenueScreen() {
  const records = [
    { id: 'SET-9901', pool: 'Tomato Pool #1', members: 3, totalAmount: 70600, splitStatus: 'Fully Disbursed', date: '2026-08-30' },
    { id: 'SET-9889', pool: 'Onion Collective #2', members: 2, totalAmount: 54000, splitStatus: 'Fully Disbursed', date: '2026-08-27' },
  ];

  return (
    <ResponsiveLayout role="fpo" title="FPO Revenue Audit" navItems={NAV_ITEMS}>
      <View style={styles.metricsRow}>
        <StatCard label="Cooperative Revenue" value="₹1,24,600" subtitle="This Month" badge="Audited" badgeColor={COLORS.success} />
        <StatCard label="Pending Settlement" value="₹24,500" subtitle="Clearing Escrows" badge="Processing" badgeColor={COLORS.secondary} />
      </View>

      <Text style={styles.sectionTitle}>Payout Settlements Ledger</Text>

      {records.map((r) => (
        <Card key={r.id} style={styles.recordCard}>
          <View style={styles.row}>
            <View>
              <Text style={styles.poolName}>{r.pool}</Text>
              <Text style={styles.subText}>Settlement ID: {r.id} • {r.date}</Text>
              <Text style={styles.subText}>Split to {r.members} Members</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>₹{r.totalAmount.toLocaleString()}</Text>
              <View style={styles.settledBadge}>
                <Text style={styles.settledText}>{r.splitStatus}</Text>
              </View>
            </View>
          </View>
        </Card>
      ))}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 12,
  },
  recordCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  poolName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  amount: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  settledBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  settledText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: COLORS.success,
  },
});
