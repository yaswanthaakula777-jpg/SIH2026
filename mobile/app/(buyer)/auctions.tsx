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
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function BuyerAuctionsScreen() {
  const { auctions, fetchAuctions } = useDataStore();

  useEffect(() => {
    fetchAuctions();
  }, []);

  return (
    <ResponsiveLayout role="buyer" title="Market Auctions" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Buyer & Seller Auctions</Text>
      <Text style={styles.subtitle}>
        Bid directly on listed farm batches or inspect responses to your active procurement auctions.
      </Text>

      {auctions.length === 0 ? (
        <EmptyState
          title="No auctions available"
          message="No live agricultural auctions are currently running. Check back shortly."
        />
      ) : (
        auctions.map((auction) => (
          <AuctionCard
            key={auction.id}
            auction={auction as any}
            onPress={() => router.push({
              pathname: '/(buyer)/auction-details',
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
