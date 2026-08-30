import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  ProduceCard,
  SearchBar,
  Select,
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

export default function BuyerMarketplaceScreen() {
  const { produce, fetchProduce } = useDataStore();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('match');

  useEffect(() => {
    fetchProduce();
  }, []);

  // Filter listings
  let filtered = produce.filter((p) =>
    p.crop.toLowerCase().includes(search.toLowerCase()) ||
    p.variety.toLowerCase().includes(search.toLowerCase())
  );

  // Sort listings
  filtered = [...filtered].sort((a, b) => {
    if (sort === 'price') return a.price - b.price;
    if (sort === 'freshness') return b.freshness - a.freshness;
    // For demo, sort by match percentage
    return (b.freshness - b.spoilageRisk) - (a.freshness - a.spoilageRisk);
  });

  return (
    <ResponsiveLayout role="buyer" title="Marketplace" navItems={NAV_ITEMS}>
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search crops, varieties..." />

      <View style={styles.filterRow}>
        <View style={{ flex: 1 }}>
          <Select
            label="Sort by"
            value={sort}
            options={[
              { label: 'Best Match', value: 'match' },
              { label: 'Lowest Price', value: 'price' },
              { label: 'Freshest', value: 'freshness' },
            ]}
            onValueChange={setSort}
          />
        </View>
      </View>

      {filtered.length === 0 ? (
        <EmptyState
          title="No produce found"
          message="No active farmer listings match your query. Try adjusting your search."
        />
      ) : (
        filtered.map((item) => (
          <ProduceCard
            key={item.id}
            item={{ ...item, match: item.id === 'prod-1' ? 94 : 76 } as any}
            onPress={() => router.push({
              pathname: '/(buyer)/produce-details',
              params: { id: item.id }
            })}
          />
        ))
      )}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
});
