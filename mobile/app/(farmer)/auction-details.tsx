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

export default function AuctionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuthStore();
  const { auctions, placeBid } = useDataStore();

  const [auction, setAuction] = useState<any>(null);
  const [bidAmt, setBidAmt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const found = auctions.find((a) => a.id === id);
    if (found) setAuction(found);
  }, [id, auctions]);

  const handlePlaceBid = async () => {
    setError('');
    if (!bidAmt || parseFloat(bidAmt) <= 0) return;
    setLoading(true);
    try {
      await placeBid(id!, user?.name || 'Guest Farmer', parseFloat(bidAmt));
      setBidAmt('');
    } catch (e: any) {
      setError(e.message || 'Failed to place bid');
    } finally {
      setLoading(false);
    }
  };

  if (!auction) {
    return <LoadingSpinner text="Loading auction details..." />;
  }

  return (
    <ResponsiveLayout role="farmer" title="Auction Details" navItems={NAV_ITEMS}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>{auction.crop.toUpperCase()} AUCTION</Text>
          <Text style={styles.timeLeft}>⏳ {auction.timeLeft}</Text>
        </View>

        <Text style={styles.subtitle}>
          Quantity: {auction.quantity} {auction.unit} | Grade {auction.grade}
        </Text>

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>Current Best Bid</Text>
            <Text style={styles.priceVal}>₹{auction.currentBid} / {auction.unit}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Place Bid Form */}
        <Text style={styles.sectionTitle}>Place a Bid</Text>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <View style={styles.bidForm}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Input
              label={`Bid Price (₹ per ${auction.unit})`}
              value={bidAmt}
              onChangeText={(val) => setBidAmt(val.replace(/[^0-9.]/g, ''))}
              placeholder={`Must exceed ₹${auction.currentBid}`}
              keyboardType="numeric"
            />
          </View>
          <Button
            title="Place Bid"
            onPress={handlePlaceBid}
            loading={loading}
            style={{ marginTop: 24, height: 48 }}
          />
        </View>

        <View style={styles.divider} />

        {/* Bids Log */}
        <Text style={styles.sectionTitle}>Bidding History</Text>
        {auction.bids.length === 0 ? (
          <Text style={styles.noBidsText}>No bids placed yet. Be the first!</Text>
        ) : (
          auction.bids.map((bid: any, idx: number) => (
            <View key={idx} style={styles.bidItem}>
              <View>
                <Text style={styles.bidderName}>👤 {bid.bidder}</Text>
                <Text style={styles.bidTime}>{bid.time}</Text>
              </View>
              <Text style={styles.bidAmount}>₹{bid.amount} / {auction.unit}</Text>
            </View>
          ))
        )}

        <Button
          title="Back to Auctions"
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
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  timeLeft: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.error,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  priceRow: {
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  priceVal: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    textAlign: 'center',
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
    marginBottom: 10,
  },
  bidForm: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  noBidsText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
  bidItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  bidderName: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  bidTime: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  bidAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
});
