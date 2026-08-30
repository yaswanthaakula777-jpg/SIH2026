import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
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
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function ProduceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { produce } = useDataStore();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    const found = produce.find((p) => p.id === id);
    if (found) setItem(found);
  }, [id, produce]);

  if (!item) {
    return <LoadingSpinner text="Fetching produce details..." />;
  }

  return (
    <ResponsiveLayout role="farmer" title="Produce Details" navItems={NAV_ITEMS}>
      <Card style={styles.detailCard}>
        <View style={styles.headerRow}>
          <Text style={styles.cropTitle}>🍅 {item.crop}</Text>
          <SpoilageBadge score={item.spoilageRisk} />
        </View>

        <View style={styles.divider} />

        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Variety</Text>
            <Text style={styles.value}>{item.variety}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Grade</Text>
            <Text style={styles.value}>Grade {item.grade}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Quantity</Text>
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
            <Text style={styles.label}>Harvest Date</Text>
            <Text style={styles.value}>{item.harvestDate}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Est. Shelf Life</Text>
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

        <Text style={styles.label}>Farm Location</Text>
        <Text style={[styles.value, { marginBottom: 12 }]}>📍 {item.farmLocation}</Text>

        {item.description ? (
          <>
            <Text style={styles.label}>Description</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </>
        ) : null}

        <Button
          title="Back to My Produce"
          onPress={() => router.back()}
          variant="outline"
          style={{ marginTop: 16 }}
        />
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
});
