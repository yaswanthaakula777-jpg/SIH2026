import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  StatusTimeline,
  LoadingSpinner,
  SpoilageBadge,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

const TIMELINE_STEPS = [
  'Order Created',
  'Seller Confirmed',
  'Transport Assigned',
  'Pickup Scheduled',
  'Picked Up',
  'In Transit',
  'Delivered',
  'Payment Completed',
  'Completed',
];

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders, updateOrderStatus } = useDataStore();

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const found = orders.find((o) => o.id === id);
    if (found) setOrder(found);
  }, [id, orders]);

  const handleConfirm = async () => {
    setLoading(true);
    await updateOrderStatus(id!, 'Seller Confirmed');
    setLoading(false);
  };

  if (!order) {
    return <LoadingSpinner text="Loading order details..." />;
  }

  const currentStepIdx = TIMELINE_STEPS.indexOf(order.status);
  const orderValue = order.quantity * order.price;

  return (
    <ResponsiveLayout role="farmer" title={`Order #${order.id}`} navItems={NAV_ITEMS}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>Order Specifications</Text>
          <Text style={styles.statusText}>{order.status}</Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Product</Text>
            <Text style={styles.value}>{order.crop}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Quantity</Text>
            <Text style={styles.value}>{order.quantity} {order.unit}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Buyer</Text>
            <Text style={styles.value}>{order.buyerName}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Total Invoice Value</Text>
            <Text style={[styles.value, { color: COLORS.success }]}>₹{orderValue.toLocaleString()}</Text>
          </View>
        </View>

        {order.spoilageRisk !== undefined && (
          <View style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={[styles.label, { marginRight: 8, marginBottom: 0 }]}>Transit Spoilage Assessment:</Text>
            <SpoilageBadge score={order.spoilageRisk} />
          </View>
        )}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Logistics Status Tracking</Text>
        <StatusTimeline steps={TIMELINE_STEPS} currentStepIndex={currentStepIdx} />

        <View style={styles.divider} />

        {order.status === 'Created' ? (
          <Button
            title="Confirm Order (Accept Sourcing)"
            onPress={handleConfirm}
            loading={loading}
            style={{ marginVertical: 8 }}
          />
        ) : null}

        <Button
          title="Back to Orders"
          onPress={() => router.back()}
          variant="outline"
          style={{ marginTop: 8 }}
        />
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '50%',
    marginBottom: 12,
  },
  label: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 2,
    fontWeight: '600',
  },
  value: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 12,
  },
});
