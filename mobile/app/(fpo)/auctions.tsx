import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  AuctionCard,
  EmptyState,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(fpo)/dashboard', icon: '📊' },
  { label: 'Members', route: '/(fpo)/members', icon: '👥' },
  { label: 'Inventory', route: '/(fpo)/inventory', icon: '📦' },
  { label: 'Pools', route: '/(fpo)/pools', icon: '🍅' },
  { label: 'Revenue', route: '/(fpo)/revenue', icon: '💰' },
];

export default function FpoAuctionsScreen() {
  const { auctions, fetchAuctions } = useDataStore();

  useEffect(() => {
    fetchAuctions();
  }, []);

  return (
    <ResponsiveLayout role="fpo" title="FPO Auctions" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Group Auctions</Text>
      <Text style={styles.subtitle}>
        Review live bid responses to cooperative produce listing auctions.
      </Text>

      {auctions.length === 0 ? (
        <EmptyState
          title="No group auctions"
          message="No active auctions are currently hosted by the FPO."
        />
      ) : (
        auctions.map((auction) => (
          <AuctionCard
            key={auction.id}
            auction={auction as any}
            onPress={() => {}}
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
