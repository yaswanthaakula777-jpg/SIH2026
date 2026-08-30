import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  ProduceCard,
  Button,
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

export default function MyProduceScreen() {
  const { user } = useAuthStore();
  const { produce, fetchProduce } = useDataStore();

  useEffect(() => {
    fetchProduce();
  }, []);

  const myProduce = produce.filter((p) => p.farmerName === user?.name || p.farmerName === 'Ravi Kumar');

  return (
    <ResponsiveLayout role="farmer" title="My Produce" navItems={NAV_ITEMS}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Listed Produce</Text>
        <Button
          title="+ Add New"
          onPress={() => router.push('/(farmer)/add-produce')}
          style={styles.addBtn}
        />
      </View>

      {myProduce.length === 0 ? (
        <EmptyState
          title="No produce listed"
          message="You haven't listed any farm produce for sale yet. Tap + Add New to create a listing."
        />
      ) : (
        myProduce.map((item) => (
          <ProduceCard
            key={item.id}
            item={item as any}
            onPress={() => router.push({
              pathname: '/(farmer)/produce-details',
              params: { id: item.id }
            })}
          />
        ))
      )}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addBtn: {
    height: 38,
    paddingHorizontal: 12,
  },
});
