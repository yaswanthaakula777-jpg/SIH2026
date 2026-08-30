import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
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

export default function BuyerRequirementsScreen() {
  const { requirements, fetchRequirements } = useDataStore();

  useEffect(() => {
    fetchRequirements();
  }, []);

  return (
    <ResponsiveLayout role="buyer" title="My Requirements" navItems={NAV_ITEMS}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Procurement Mandates</Text>
        <Button
          title="+ Create New"
          onPress={() => router.push('/(buyer)/create-requirement')}
          style={styles.addBtn}
        />
      </View>

      {requirements.length === 0 ? (
        <EmptyState
          title="No sourcing requirements"
          message="You haven't listed any procurement requirements yet. Post one to trigger matching pools."
        />
      ) : (
        requirements.map((req) => (
          <Card key={req.id} style={styles.reqCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cropTitle}>🍅 {req.crop}</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{req.status.toUpperCase()}</Text>
              </View>
            </View>

            <View style={styles.details}>
              <Text style={styles.detailItem}>📦 Target Qty: {req.quantity} {req.unit}</Text>
              <Text style={styles.detailItem}>🌾 Desired Quality: Grade {req.grade}</Text>
              <Text style={styles.detailItem}>💰 Max Price: ₹{req.maxPrice}/{req.unit}</Text>
              <Text style={styles.detailItem}>📍 Location: {req.deliveryLocation}</Text>
            </View>

            <View style={styles.actionRow}>
              <Button
                title="View Smart Recommendations"
                onPress={() => router.push({
                  pathname: '/(buyer)/recommendations',
                  params: { reqId: req.id }
                })}
                variant="secondary"
                style={{ flex: 1, marginRight: 8, height: 36 }}
              />
              <Button
                title="Supplier Comparison"
                onPress={() => router.push({
                  pathname: '/(buyer)/comparison',
                  params: { reqId: req.id }
                })}
                variant="outline"
                style={{ flex: 1, height: 36 }}
              />
            </View>
          </Card>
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
  reqCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cropTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  statusBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  details: {
    marginVertical: 12,
  },
  detailItem: {
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 3,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
});
