import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ResponsiveLayout, RouteCard, Button } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function BuyerTrackingScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  // Mock route calculations matching the pool recommendation
  const mockRoute = {
    pickups: [
      { name: 'Ravi Kumar (Chikballapur)', quantity: 800, status: 'Loaded' },
      { name: 'Farmer A (Sidlaghatta)', quantity: 700, status: 'Loaded' },
      { name: 'Farmer C (Kolar)', quantity: 500, status: 'Arrived' },
    ],
    destination: 'Hotel ABC, Indiranagar',
    distance: 86,
    duration: '2.5 Hours',
    capacity: 2500,
    utilization: 80,
  };

  return (
    <ResponsiveLayout role="buyer" title={`Track Order #${orderId}`} navItems={NAV_ITEMS}>
      <Text style={styles.title}>Live Transit Logistics</Text>
      <Text style={styles.subtitle}>
        FarmFresh pooled transport routes are optimized dynamically using vehicle checkpoints.
      </Text>

      <RouteCard route={mockRoute as any} />

      <Button
        title="Go Back"
        onPress={() => router.back()}
        variant="outline"
        style={{ marginTop: 16 }}
      />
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
