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
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function FarmerOrdersScreen() {
  const { user } = useAuthStore();
  const { orders, fetchOrders } = useDataStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  const myOrders = orders.filter((o) => o.farmerName === user?.name || o.farmerName === 'Ravi Kumar');

  return (
    <ResponsiveLayout role="farmer" title="My Orders" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Logistics & Sales Orders</Text>
      <Text style={styles.subtitle}>
        Track transaction pipelines, print packing lists, and request pick-ups.
      </Text>

      {myOrders.length === 0 ? (
        <EmptyState
          title="No orders found"
          message="You have no active orders or sales currently. Sells will appear once buyers match your listings."
        />
      ) : (
        myOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            onPress={() => router.push({
              pathname: '/(farmer)/order-details',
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
