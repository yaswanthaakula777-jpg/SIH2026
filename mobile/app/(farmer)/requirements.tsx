import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  EmptyState,
  Badge,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function BuyerRequirementsScreen() {
  const { requirements, fetchRequirements } = useDataStore();
  const [offered, setOffered] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchRequirements();
  }, []);

  const handleOffer = (reqId: string) => {
    setOffered((prev) => ({ ...prev, [reqId]: true }));
  };

  return (
    <ResponsiveLayout role="farmer" title="Buyer Requirements" navItems={NAV_ITEMS}>
      <Text style={styles.sectionTitle}>Crops Demanded by Buyers</Text>
      <Text style={styles.subtitle}>
        Review what local buyers are searching for. Send supply proposals directly.
      </Text>

      {requirements.length === 0 ? (
        <EmptyState
          title="No active requirements"
          message="No buyers are currently listing active requirements. Check back soon."
        />
      ) : (
        requirements.map((req) => {
          const isOffered = offered[req.id];
          return (
            <Card key={req.id} style={styles.reqCard}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.buyerTitle}>{req.buyerName}</Text>
                  <Text style={styles.cropText}>
                    {req.quantity} {req.unit} {req.crop} (Grade {req.grade})
                  </Text>
                </View>
                <View style={styles.matchBadge}>
                  <Text style={styles.matchBadgeText}>94% Match</Text>
                </View>
              </View>

              <View style={styles.details}>
                <Text style={styles.detailText}>📍 Delivery: {req.deliveryLocation}</Text>
                <Text style={styles.detailText}>⏱️ Deadline: {req.deliveryDeadlineHours} Hours</Text>
                <Text style={styles.detailText}>💰 Max Budget: ₹{req.maxPrice} / {req.unit}</Text>
              </View>

              {isOffered ? (
                <View style={styles.successBox}>
                  <Text style={styles.successText}>✓ Supply proposal submitted successfully!</Text>
                </View>
              ) : (
                <View style={styles.btnRow}>
                  <Button
                    title="Offer Supply"
                    onPress={() => handleOffer(req.id)}
                    style={styles.offerBtn}
                  />
                </View>
              )}
            </Card>
          );
        })
      )}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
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
  reqCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  buyerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  cropText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 2,
  },
  matchBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  matchBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  details: {
    marginVertical: 10,
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: 6,
  },
  detailText: {
    fontSize: 12,
    color: COLORS.text,
    marginBottom: 3,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  offerBtn: {
    height: 36,
    paddingHorizontal: 16,
  },
  successBox: {
    backgroundColor: COLORS.successLight,
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  successText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
