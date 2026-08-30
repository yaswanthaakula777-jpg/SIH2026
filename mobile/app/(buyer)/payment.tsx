import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Select,
  Button,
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

export default function BuyerPaymentScreen() {
  const { orderId, amount } = useLocalSearchParams<{ orderId: string; amount: string }>();
  const { processPayment } = useDataStore();

  const [method, setMethod] = useState('upi');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [txnId, setTxnId] = useState('');

  const handlePay = async () => {
    setLoading(true);
    const numericAmt = parseFloat(amount || '0');
    await processPayment(orderId!, method, numericAmt);
    setTxnId('TXN-MOCK-' + Math.floor(1000000000 + Math.random() * 9000000000));
    setSuccess(true);
    setLoading(false);
  };

  return (
    <ResponsiveLayout role="buyer" title="Settle Invoice" navItems={NAV_ITEMS}>
      <Card style={styles.card}>
        {success ? (
          <View style={styles.center}>
            <Text style={{ fontSize: 44, marginBottom: 12 }}>💳</Text>
            <Text style={styles.successTitle}>Transaction Settled!</Text>
            <Text style={styles.successSub}>
              Invoice for Order #{orderId} has been paid successfully.
            </Text>
            <View style={styles.txnBox}>
              <Text style={styles.txnLabel}>Ref ID:</Text>
              <Text style={styles.txnVal}>{txnId}</Text>
            </View>
            <Button
              title="Return to Orders"
              onPress={() => router.replace('/(buyer)/orders')}
              style={{ width: '100%', marginTop: 16 }}
            />
          </View>
        ) : (
          <>
            <Text style={styles.title}>Simulated ESCROW Settlement</Text>
            <Text style={styles.subtitle}>
              Complete simulated payment to authorize bank clearance and release farmer funds.
            </Text>

            <View style={styles.amountBox}>
              <Text style={styles.amountLabel}>Total Invoice Amount</Text>
              <Text style={styles.amountVal}>₹{parseFloat(amount || '0').toLocaleString()}</Text>
            </View>

            <Select
              label="Simulated Payment Method"
              value={method}
              options={[
                { label: 'Simulated BHIM UPI', value: 'upi' },
                { label: 'Simulated Card (Visa/Mastercard)', value: 'card' },
                { label: 'Simulated NetBanking', value: 'netbanking' },
                { label: 'Direct Bank Clearance (NEFT/RTGS)', value: 'neft' },
              ]}
              onValueChange={setMethod}
            />

            <Button
              title={`Confirm simulated payment of ₹${parseFloat(amount || '0').toLocaleString()}`}
              onPress={handlePay}
              loading={loading}
              variant="secondary"
              style={{ marginTop: 16 }}
            />

            <Button
              title="Cancel"
              onPress={() => router.back()}
              variant="outline"
              style={{ marginTop: 8 }}
            />
          </>
        )}
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    maxWidth: 500,
    alignSelf: 'center',
    width: '100%',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  successSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  txnBox: {
    backgroundColor: COLORS.background,
    padding: 10,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    width: '100%',
    justifyContent: 'center',
  },
  txnLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginRight: 6,
  },
  txnVal: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  amountBox: {
    backgroundColor: COLORS.background,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  amountLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  amountVal: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
});
