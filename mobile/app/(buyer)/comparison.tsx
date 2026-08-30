import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveLayout, Card, PriceComparison } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function SupplierComparisonScreen() {
  const comparisonRows = [
    { metric: 'Price/kg', sellerA: '₹31.00', sellerB: '₹32.00', pool: '₹31.20', isRecommended: true },
    { metric: 'Distance', sellerA: '200 km', sellerB: '20 km', pool: '60 km', isRecommended: true },
    { metric: 'Transport /kg', sellerA: '₹8.00', sellerB: '₹2.00', pool: '₹3.40', isRecommended: true },
    { metric: 'Spoilage Risk', sellerA: '34%', sellerB: '8%', pool: '12%', isRecommended: true },
    { metric: 'Match Score', sellerA: '76%', sellerB: '89%', pool: '94%', isRecommended: true },
    { metric: 'Effective Cost', sellerA: '₹81,300', sellerB: '₹78,000', pool: '₹70,600', isRecommended: true },
  ];

  return (
    <ResponsiveLayout role="buyer" title="Compare Suppliers" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Procurement Analysis Matrix</Text>
      <Text style={styles.subtitle}>
        A detailed comparison of single suppliers versus the optimized cooperative pool solution.
      </Text>

      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.matrixTitle}>Sourcing Plan Side-by-Side</Text>
          <View style={styles.recommendedBadge}>
            <Text style={styles.badgeText}>⭐ COOPERATIVE POOL RECOMMENDED</Text>
          </View>
        </View>

        <PriceComparison rows={comparisonRows} />

        <View style={styles.explanationBox}>
          <Text style={styles.explanationTitle}>Why Collective Pool is Recommended:</Text>
          <Text style={styles.explanationText}>
            • Fulfills 100% of required volume (2,000 kg).
            {'\n'}• Sourced from local farms (average distance 60km) to maintain high shelf life.
            {'\n'}• Shared transporter route decreases logistics rate by ₹4.60 per kg.
            {'\n'}• Effective sourcing cost is ₹7,400 cheaper than Seller A.
          </Text>
        </View>
      </Card>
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
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  header: {
    marginBottom: 12,
  },
  matrixTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  recommendedBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  explanationBox: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  explanationTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 6,
  },
  explanationText: {
    fontSize: 12,
    color: COLORS.text,
    lineHeight: 18,
  },
});
