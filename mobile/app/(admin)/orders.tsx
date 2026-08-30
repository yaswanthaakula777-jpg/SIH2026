import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  OrderCard,
  EmptyState,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(admin)/dashboard', icon: '📊' },
  { label: 'Users', route: '/(admin)/users', icon: '👥' },
  { label: 'Orders', route: '/(admin)/orders', icon: '📦' },
  { label: 'Disputes', route: '/(admin)/disputes', icon: '⚖️' },
];

export default function AdminOrdersScreen() {
  const { orders, fetchOrders } = useDataStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <ResponsiveLayout role="admin" title="Global Orders" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Global Transaction Ledger</Text>
      <Text style={styles.subtitle}>
        Observe status states for all crop procurements and logistics contracts.
      </Text>

      {orders.length === 0 ? (
        <EmptyState
          title="No orders found"
          message="No active transactions exist inside the system registry currently."
        />
      ) : (
        orders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            onPress={() => {}}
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
