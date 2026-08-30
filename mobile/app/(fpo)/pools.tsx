import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  PoolCard,
  EmptyState,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(fpo)/dashboard', icon: '📊' },
  { label: 'Members', route: '/(fpo)/members', icon: '👥' },
  { label: 'Inventory', route: '/(fpo)/inventory', icon: '📦' },
  { label: 'Pools', route: '/(fpo)/pools', icon: '🍅' },
  { label: 'Revenue', route: '/(fpo)/revenue', icon: '💰' },
];

export default function FpoPoolsScreen() {
  const { pools, fetchPools } = useDataStore();

  useEffect(() => {
    fetchPools();
  }, []);

  return (
    <ResponsiveLayout role="fpo" title="Group Pools" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Cooperative Shipping Pools</Text>
      <Text style={styles.subtitle}>
        Manage combined shipments for FPO member farms to reduce overall transport costs.
      </Text>

      {pools.length === 0 ? (
        <EmptyState
          title="No active pools"
          message="There are no active collective pools."
        />
      ) : (
        pools.map((pool) => (
          <PoolCard
            key={pool.id}
            pool={pool as any}
            onPress={() => router.push({
              pathname: '/(fpo)/pool-details',
              params: { id: pool.id }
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
