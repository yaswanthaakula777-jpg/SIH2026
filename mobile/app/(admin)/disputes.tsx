import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveLayout, Card, Button, Badge } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(admin)/dashboard', icon: '📊' },
  { label: 'Users', route: '/(admin)/users', icon: '👥' },
  { label: 'Orders', route: '/(admin)/orders', icon: '📦' },
  { label: 'Disputes', route: '/(admin)/disputes', icon: '⚖️' },
];

export default function AdminDisputesScreen() {
  const [disputes, setDisputes] = useState([
    {
      id: 'DISP-702',
      orderId: 'ord-101',
      buyer: 'Hotel ABC',
      seller: 'Ravi Kumar',
      issue: 'Tomato spoilage exceeds threshold. Buyer claims 15% damage due to cold chain interruption.',
      value: '₹22,400',
      status: 'Open',
    },
    {
      id: 'DISP-689',
      orderId: 'ord-94',
      buyer: 'Wholesale Depot',
      seller: 'Farmer B',
      issue: 'Weight discrepancy. Buyer reports receiving 1,460kg instead of 1,500kg listing.',
      value: '₹1,800',
      status: 'Open',
    },
  ]);

  const [resolved, setResolved] = useState<Record<string, string>>({});

  const handleResolve = (id: string, resolution: string) => {
    setResolved((prev) => ({ ...prev, [id]: resolution }));
    setDisputes(
      disputes.map((d) => (d.id === id ? { ...d, status: 'Resolved' } : d))
    );
  };

  return (
    <ResponsiveLayout role="admin" title="Disputes Arbitration" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Logistics Escrow Arbitration</Text>
      <Text style={styles.subtitle}>
        Arbitrate escrow claims submitted by buyers regarding quality thresholds or weight telemetry variances.
      </Text>

      {disputes.map((d) => {
        const resolution = resolved[d.id];
        return (
          <Card key={d.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.dispId}>Dispute {d.id} • Order #{d.orderId}</Text>
              <Badge label={d.status} status={d.status === 'Open' ? 'warning' : 'success'} />
            </View>

            <View style={styles.details}>
              <Text style={styles.detailText}>🏢 Sourcing Buyer: {d.buyer}</Text>
              <Text style={styles.detailText}>👤 Farmer Seller: {d.seller}</Text>
              <Text style={styles.detailText}>💰 Escrow Value: {d.value}</Text>
              <Text style={[styles.detailText, { marginTop: 6, fontStyle: 'italic' }]}>
                Issue description: "{d.issue}"
              </Text>
            </View>

            {d.status === 'Open' ? (
              <View style={styles.btnRow}>
                <Button
                  title="Refund Buyer"
                  onPress={() => handleResolve(d.id, 'Refunded Buyer')}
                  variant="danger"
                  style={styles.actionBtn}
                />
                <Button
                  title="Release to Farmer"
                  onPress={() => handleResolve(d.id, 'Released to Farmer')}
                  variant="secondary"
                  style={styles.actionBtn}
                />
              </View>
            ) : (
              <View style={styles.resolvedBox}>
                <Text style={styles.resolvedText}>✓ Resolved: {resolution || 'Approved'}</Text>
              </View>
            )}
          </Card>
        );
      })}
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
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dispId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  details: {
    marginVertical: 8,
    backgroundColor: COLORS.background,
    padding: 10,
    borderRadius: 6,
  },
  detailText: {
    fontSize: 12,
    color: COLORS.text,
    marginBottom: 3,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  actionBtn: {
    height: 36,
    paddingHorizontal: 12,
    marginLeft: 8,
  },
  resolvedBox: {
    backgroundColor: COLORS.successLight,
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  resolvedText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
