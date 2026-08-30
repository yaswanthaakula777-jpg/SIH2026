import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  AuctionCard,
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

export default function FarmerAuctionsScreen() {
  const { auctions, fetchAuctions } = useDataStore();

  useEffect(() => {
    fetchAuctions();
  }, []);

  return (
    <ResponsiveLayout role="farmer" title="Two-Way Auctions" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Live Bidding Arena</Text>
      <Text style={styles.subtitle}>
        Compete in transparent two-way bidding. Bid on buyer tenders or host listings for buyers to bid.
      </Text>

      {auctions.length === 0 ? (
        <EmptyState
          title="No active auctions"
          message="There are no active auctions at the moment. Please check back later."
        />
      ) : (
        auctions.map((auction) => (
          <AuctionCard
            key={auction.id}
            auction={auction as any}
            onPress={() => router.push({
              pathname: '/(farmer)/auction-details',
              params: { id: auction.id }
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
