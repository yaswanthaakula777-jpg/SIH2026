import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Input,
  Button,
  LoadingSpinner,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function PoolDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuthStore();
  const { pools, joinPool } = useDataStore();

  const [pool, setPool] = useState<any>(null);
  const [qty, setQty] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const found = pools.find((p) => p.id === id);
    if (found) setPool(found);
  }, [id, pools]);

  const handleJoin = async () => {
    if (!qty || parseFloat(qty) <= 0) return;
    setLoading(true);
    await joinPool(id!, user?.name || 'Ravi Kumar', parseFloat(qty));
    setQty('');
    setLoading(false);
  };

  if (!pool) {
    return <LoadingSpinner text="Fetching pool information..." />;
  }

  const percent = Math.min(100, Math.round((pool.currentQty / pool.requiredQty) * 100));

  return (
    <ResponsiveLayout role="farmer" title="Pool Details" navItems={NAV_ITEMS}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>🍅 {pool.crop} Collective Pool</Text>
          <Text style={styles.savingText}>Save ₹{pool.saving} Transport</Text>
        </View>

        <Text style={styles.meta}>
          Progress: {pool.currentQty} / {pool.requiredQty} {pool.unit} ({percent}%)
        </Text>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${percent}%` }]} />
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Members & Allocations</Text>
        {pool.members.map((member: any, idx: number) => (
          <View key={idx} style={styles.memberRow}>
            <Text style={styles.memberName}>👤 {member.name}</Text>
            <Text style={styles.memberQty}>
              {member.quantity} {pool.unit}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Logistics Schedule</Text>
        <Text style={styles.scheduleVal}>📅 Pickup Date: {pool.pickupSchedule || 'Pending Completion'}</Text>
        <Text style={styles.scheduleVal}>⏳ Deadline: {pool.deadline}</Text>

        <View style={styles.divider} />

        {/* Join Pool form */}
        <Text style={styles.sectionTitle}>Contribute Your Produce</Text>
        <View style={styles.joinForm}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Input
              label={`Quantity to commit (${pool.unit})`}
              value={qty}
              onChangeText={(val) => setQty(val.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 500"
              keyboardType="numeric"
            />
          </View>
          <Button
            title="Join Pool"
            onPress={handleJoin}
            loading={loading}
            style={{ marginTop: 24, height: 48 }}
          />
        </View>

        <Button
          title="Back to Pools"
          onPress={() => router.back()}
          variant="outline"
          style={{ marginTop: 16 }}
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
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  savingText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  meta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  progressContainer: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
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
    marginBottom: 8,
  },
  memberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  memberName: {
    fontSize: 14,
    color: COLORS.text,
  },
  memberQty: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  scheduleVal: {
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 4,
  },
  joinForm: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
});
