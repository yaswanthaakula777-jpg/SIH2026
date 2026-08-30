import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  PoolCard,
  Card,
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

export default function FarmerPoolsScreen() {
  const { pools, fetchPools } = useDataStore();

  useEffect(() => {
    fetchPools();
  }, []);

  return (
    <ResponsiveLayout role="farmer" title="Farm Pooling" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Cooperative Supply Pools</Text>
      <Text style={styles.subtitle}>
        Combine your produce quantities with neighboring farmers to fulfill large buyer contracts and share transit expenses.
      </Text>

      {pools.length === 0 ? (
        <EmptyState
          title="No active pools"
          message="There are no active collective shipping pools in your district at this moment."
        />
      ) : (
        pools.map((pool) => (
          <PoolCard
            key={pool.id}
            pool={pool as any}
            onPress={() => router.push({
              pathname: '/(farmer)/pool-details',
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
