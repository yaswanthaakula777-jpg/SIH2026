import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  OrderCard,
  EmptyState,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function BuyerOrdersScreen() {
  const { user } = useAuthStore();
  const { orders, fetchOrders } = useDataStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  const buyerNameShort = user?.name?.split(' ')[0] || 'Hotel';
  const myOrders = orders.filter((o) => o.buyerName.includes(buyerNameShort) || o.buyerName.includes('Hotel ABC'));

  return (
    <ResponsiveLayout role="buyer" title="My Procurements" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Procurement Orders</Text>
      <Text style={styles.subtitle}>
        Monitor delivery timelines, check spoilage metrics, and pay invoices.
      </Text>

      {myOrders.length === 0 ? (
        <EmptyState
          title="No orders found"
          message="You have no active procurement orders. Navigate to Marketplace or Sourcing to initiate purchases."
        />
      ) : (
        myOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            onPress={() => router.push({
              pathname: '/(buyer)/order-details',
              params: { id: order.id }
            })}
          />
        ))
      )}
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
});
