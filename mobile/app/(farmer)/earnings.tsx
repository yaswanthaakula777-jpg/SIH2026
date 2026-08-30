import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveLayout, Card, StatCard } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function EarningsScreen() {
  const transactions = [
    { id: 'TXN-9081', crop: 'Tomatoes', amount: 22400, date: '2026-08-28', status: 'Settled' },
    { id: 'TXN-9022', crop: 'Tomatoes (Pooled)', amount: 16000, date: '2026-08-25', status: 'Settled' },
    { id: 'TXN-8940', crop: 'Onions', amount: 4400, date: '2026-08-18', status: 'Settled' },
  ];

  return (
    <ResponsiveLayout role="farmer" title="My Earnings" navItems={NAV_ITEMS}>
      <View style={styles.metricsRow}>
        <StatCard label="Total Disbursed" value="₹42,800" subtitle="This Month" badge="Paid" badgeColor={COLORS.success} />
        <StatCard label="Pending Clearing" value="₹22,400" subtitle="Order #ord-101" badge="Processing" badgeColor={COLORS.secondary} />
      </View>

      <Text style={styles.sectionTitle}>Payout Log</Text>

      {transactions.map((t) => (
        <Card key={t.id} style={styles.payoutCard}>
          <View style={styles.row}>
            <View>
              <Text style={styles.cropName}>{t.crop}</Text>
              <Text style={styles.txId}>Ref ID: {t.id} • {t.date}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>+ ₹{t.amount.toLocaleString()}</Text>
              <View style={styles.settledBadge}>
                <Text style={styles.settledText}>{t.status}</Text>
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
  payoutCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cropName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  txId: {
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
