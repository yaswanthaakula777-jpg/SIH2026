import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Input,
  Select,
  Button,
  Card,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(buyer)/dashboard', icon: '📊' },
  { label: 'Marketplace', route: '/(buyer)/marketplace', icon: '🛒' },
  { label: 'Sourcing Req', route: '/(buyer)/requirements', icon: '📋' },
  { label: 'Auctions', route: '/(buyer)/auctions', icon: '⚡' },
  { label: 'My Orders', route: '/(buyer)/orders', icon: '📦' },
];

export default function CreateRequirementScreen() {
  const { user } = useAuthStore();
  const { addRequirement } = useDataStore();

  const [crop, setCrop] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [grade, setGrade] = useState('A');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState(user?.location || '');
  const [deadline, setDeadline] = useState('24');
  const [freshness, setFreshness] = useState('80');
  const [special, setSpecial] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFindSuppliers = async () => {
    setError('');
    if (!crop || !quantity || !price || !location) {
      setError('Please fill in Crop, Quantity, Max Budget, and Delivery Location');
      return;
    }

    setLoading(true);
    try {
      const newReq = {
        crop,
        quantity: parseFloat(quantity),
        unit,
        grade,
        maxPrice: parseFloat(price),
        deliveryLocation: location,
        deliveryDeadlineHours: parseInt(deadline) || 24,
        minFreshness: parseInt(freshness) || 80,
        specialReqs: special,
        buyerName: user?.name || 'Hotel ABC',
      };
      // Call service
      await addRequirement(newReq);

      // Sourcing successfully completed -> Go straight to smart matching recommendations
      router.push('/(buyer)/requirements');
    } catch (err: any) {
      setError(err.message || 'Failed to publish requirement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ResponsiveLayout role="buyer" title="Create Requirement" navItems={NAV_ITEMS}>
      <Card style={styles.formCard}>
        <Text style={styles.formTitle}>Define Sourcing Requirement</Text>

        {error ? <Text style={styles.formError}>{error}</Text> : null}

        <Input label="Crop / Product Needed" value={crop} onChangeText={setCrop} placeholder="e.g. Tomatoes" />

        <View style={styles.row}>
          <View style={{ flex: 2, marginRight: 8 }}>
            <Input
              label="Quantity Required"
              value={quantity}
              onChangeText={(val) => setQuantity(val.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 2000"
              keyboardType="numeric"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Select
              label="Unit"
              value={unit}
              options={[
                { label: 'kg', value: 'kg' },
                { label: 'quintal', value: 'quintal' },
                { label: 'tons', value: 'tons' },
              ]}
              onValueChange={setUnit}
            />
          </View>
        </View>

        <Select
          label="Quality Grade"
          value={grade}
          options={[
            { label: 'Grade A (Premium Sourcing)', value: 'A' },
            { label: 'Grade B (Secondary Sourcing)', value: 'B' },
            { label: 'Grade C (Low)', value: 'C' },
          ]}
          onValueChange={setGrade}
        />

        <Input
          label="Maximum Sourcing Price (₹ per unit)"
          value={price}
          onChangeText={(val) => setPrice(val.replace(/[^0-9.]/g, ''))}
          placeholder="e.g. 35"
          keyboardType="numeric"
        />

        <Input label="Delivery Drop-off Location" value={location} onChangeText={setLocation} placeholder="e.g. Indiranagar, Bengaluru" />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Input
              label="Delivery Deadline (Hours)"
              value={deadline}
              onChangeText={(val) => setDeadline(val.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 24"
              keyboardType="numeric"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Input
              label="Minimum Freshness (%)"
              value={freshness}
              onChangeText={(val) => setFreshness(val.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 80"
              keyboardType="numeric"
            />
          </View>
        </View>

        <Input
          label="Special Instructions (Optional)"
          value={special}
          onChangeText={setSpecial}
          placeholder="e.g. Needs temperature controlled cold chain"
          multiline
          numberOfLines={2}
        />

        <Button title="🔍 Find Best Suppliers" onPress={handleFindSuppliers} loading={loading} style={{ marginTop: 12 }} />
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  formCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 500,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 8,
  },
  formError: {
    color: COLORS.error,
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
  },
});
