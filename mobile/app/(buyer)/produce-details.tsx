import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  LoadingSpinner,
  SpoilageBadge,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function BuyerProduceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuthStore();
  const { produce, orders, fetchOrders } = useDataStore();
  const [item, setItem] = useState<any>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const found = produce.find((p) => p.id === id);
    if (found) setItem(found);
  }, [id, produce]);

  const handleBuy = async () => {
    setLoading(true);
    // Simulate placing direct order
    orders.push({
      id: 'ord-' + (orders.length + 101),
      crop: item.crop,
      quantity: item.quantity,
      unit: item.unit,
      price: item.price,
      status: 'Created',
      buyerName: user?.name || 'Hotel ABC',
      farmerName: item.farmerName,
      date: new Date().toISOString().split('T')[0],
      spoilageRisk: item.spoilageRisk,
    });
    await fetchOrders();
    setSuccess(true);
    setLoading(false);
  };

  if (!item) {
    return <LoadingSpinner text="Fetching produce details..." />;
  }

  return (
    <ResponsiveLayout role="buyer" title="Produce Details" navItems={NAV_ITEMS}>
      <Card style={styles.detailCard}>
        {success ? (
          <View style={styles.successContainer}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>🎉</Text>
            <Text style={styles.successTitle}>Order Placed Successfully!</Text>
            <Text style={styles.successSub}>
              Order is waiting for {item.farmerName} confirmation.
            </Text>
            <Button
              title="Track Orders"
              onPress={() => router.push('/(buyer)/orders')}
              style={{ marginTop: 16, width: '100%' }}
            />
          </View>
        ) : (
          <>
            <View style={styles.headerRow}>
              <Text style={styles.cropTitle}>🍅 {item.crop}</Text>
              <SpoilageBadge score={item.spoilageRisk} />
            </View>

            <View style={styles.divider} />

            <View style={styles.grid}>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Farmer / Supplier</Text>
                <Text style={styles.value}>{item.farmerName}</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Grade</Text>
                <Text style={styles.value}>Grade {item.grade}</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Quantity Available</Text>
                <Text style={styles.value}>{item.quantity} {item.unit}</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Price</Text>
                <Text style={styles.value}>₹{item.price} / {item.unit}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionHeading}>Shelf Life & Storage</Text>
            <View style={styles.grid}>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Harvest Timestamp</Text>
                <Text style={styles.value}>{item.harvestDate}</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Estimated Shelf Life</Text>
                <Text style={styles.value}>{item.shelfLifeHours} Hours</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Storage Condition</Text>
                <Text style={styles.value}>{item.storageCondition}</Text>
              </View>
              <View style={styles.gridItem}>
                <Text style={styles.label}>Freshness Rating</Text>
                <Text style={[styles.value, { color: COLORS.success }]}>{item.freshness}%</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.label}>Farmer Sourcing Location</Text>
            <Text style={[styles.value, { marginBottom: 12 }]}>📍 {item.farmLocation}</Text>

            {item.description ? (
              <>
                <Text style={styles.label}>Seller Comments</Text>
                <Text style={styles.desc}>{item.description}</Text>
              </>
            ) : null}

            <Button
              title={`Buy Sourced Batch (Total: ₹${(item.quantity * item.price).toLocaleString()})`}
              onPress={handleBuy}
              loading={loading}
              style={{ marginTop: 16 }}
            />
            <Button
              title="Back to Marketplace"
              onPress={() => router.back()}
              variant="outline"
              style={{ marginTop: 8 }}
            />
          </>
        )}
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  detailCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cropTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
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
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
    fontWeight: '600',
  },
  value: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 10,
  },
  desc: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  successSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});
