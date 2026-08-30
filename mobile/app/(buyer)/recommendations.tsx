import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  MatchScore,
  LoadingSpinner,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function SmartRecommendationsScreen() {
  const { reqId } = useLocalSearchParams<{ reqId: string }>();
  const { user } = useAuthStore();
  const { recommendations, loading, fetchRecommendations, createOrderFromPlan } = useDataStore();

  useEffect(() => {
    if (reqId) {
      fetchRecommendations(reqId);
    }
  }, [reqId]);

  const handleSelectPlan = async (plan: any) => {
    await createOrderFromPlan(plan, user?.name || 'Hotel ABC');
    router.replace('/(buyer)/orders');
  };

  if (loading) {
    return <LoadingSpinner text="Computing optimal supplier plans..." />;
  }

  return (
    <ResponsiveLayout role="buyer" title="Smart Recommendations" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Optimized Procurement Plans</Text>
      <Text style={styles.subtitle}>
        FarmFresh calculated the following supplier combinations to meet 100% of your requirement at the lowest overall cost.
      </Text>

      {recommendations.map((plan, idx) => (
        <Card key={idx} style={[styles.planCard, idx === 0 ? styles.bestPlan : null]}>
          {idx === 0 && (
            <View style={styles.badgeRow}>
              <View style={styles.bestBadge}>
                <Text style={styles.bestText}>✓ BEST MATCH (RECOMMENDED)</Text>
              </View>
            </View>
          )}

          <View style={styles.row}>
            <Text style={styles.planName}>{plan.planName}</Text>
            <MatchScore score={plan.matchScore} />
          </View>

          <Text style={styles.description}>{plan.description}</Text>

          <View style={styles.divider} />

          {/* Supplier components */}
          <Text style={styles.header}>Supplier Contributions</Text>
          {plan.items.map((item, itemIdx) => (
            <View key={itemIdx} style={styles.supplierRow}>
              <View>
                <Text style={styles.supplierName}>👤 {item.farmerName}</Text>
                <Text style={styles.supplierMeta}>Distance: {item.distance} km away</Text>
              </View>
              <Text style={styles.supplierQty}>
                {item.quantity} kg @ ₹{item.price}/kg
              </Text>
            </View>
          ))}

          <div style={styles.divider} />

          {/* Cost Breakdown */}
          <Text style={styles.header}>Effective Sourcing Cost</Text>
          <View style={styles.costGrid}>
            <View style={styles.costItem}>
              <Text style={styles.costLabel}>Produce Cost</Text>
              <Text style={styles.costVal}>₹{plan.breakdown.produce.toLocaleString()}</Text>
            </View>
            <View style={styles.costItem}>
              <Text style={styles.costLabel}>Transport Fee</Text>
              <Text style={styles.costVal}>₹{plan.breakdown.transport.toLocaleString()}</Text>
            </View>
            <View style={styles.costItem}>
              <Text style={styles.costLabel}>Spoilage Risk Cost</Text>
              <Text style={styles.costVal}>₹{plan.breakdown.spoilage.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.totalCostBox}>
            <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontWeight: '600' }}>Effective Sourcing Cost</Text>
            <Text style={styles.totalPrice}>₹{plan.effectiveCost.toLocaleString()}</Text>
          </View>

          {/* Rationale bullet checkmarks */}
          {idx === 0 && (
            <View style={styles.rationaleBox}>
              <Text style={styles.rationaleItem}>✓ Meets full 2,000 kg volume target</Text>
              <Text style={styles.rationaleItem}>✓ Shared transport routing (savings: ₹4,200)</Text>
              <Text style={styles.rationaleItem}>✓ Estimated spoilage risk restricted to 12%</Text>
            </View>
          )}

          <Button
            title="Procure & Initiate Order Plan"
            onPress={() => handleSelectPlan(plan)}
            variant={idx === 0 ? 'secondary' : 'primary'}
            style={styles.selectBtn}
          />
        </Card>
      ))}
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
  planCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 16,
  },
  bestPlan: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  bestBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  bestText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  planName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  description: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  divider: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  header: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 8,
  },
  supplierRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  supplierName: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.text,
  },
  supplierMeta: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  supplierQty: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  costGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  costItem: {
    flex: 1,
    alignItems: 'center',
  },
  costLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  costVal: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  totalCostBox: {
    backgroundColor: COLORS.background,
    padding: 10,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  rationaleBox: {
    backgroundColor: COLORS.successLight,
    padding: 10,
    borderRadius: 6,
    marginTop: 12,
  },
  rationaleItem: {
    fontSize: 11,
    color: COLORS.success,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  selectBtn: {
    marginTop: 16,
  },
});
