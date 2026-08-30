import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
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
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function AddProduceScreen() {
  const { user } = useAuthStore();
  const { addProduceItem } = useDataStore();

  const [crop, setCrop] = useState('');
  const [variety, setVariety] = useState('');
  const [grade, setGrade] = useState('A');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState(user?.location || '');
  const [shelfLife, setShelfLife] = useState('48');
  const [storage, setStorage] = useState('Ambient Shade');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    if (!crop || !variety || !quantity || !price) {
      setError('Please fill in Crop, Variety, Quantity, and Price');
      return;
    }

    setLoading(true);
    try {
      await addProduceItem({
        crop,
        variety,
        grade,
        quantity: parseFloat(quantity),
        unit,
        price: parseFloat(price),
        farmerName: user?.name || 'Ravi Kumar',
        farmLocation: location,
        shelfLifeHours: parseInt(shelfLife) || 48,
        storageCondition: storage,
        description,
        availableFrom: new Date().toISOString().split('T')[0],
        availableUntil: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      });
      router.back();
    } catch (err: any) {
      setError(err.message || 'Failed to list produce');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ResponsiveLayout role="farmer" title="Add Produce" navItems={NAV_ITEMS}>
      <Card style={styles.formCard}>
        <Text style={styles.formTitle}>List Crop for Sale</Text>

        {error ? <Text style={styles.formError}>{error}</Text> : null}

        <Input label="Crop / Product" value={crop} onChangeText={setCrop} placeholder="e.g. Tomatoes" />
        <Input label="Variety" value={variety} onChangeText={setVariety} placeholder="e.g. Vaishnavi" />

        <Select
          label="Grade"
          value={grade}
          options={[
            { label: 'Grade A (Excellent)', value: 'A' },
            { label: 'Grade B (Average)', value: 'B' },
            { label: 'Grade C (Low)', value: 'C' },
          ]}
          onValueChange={setGrade}
        />

        <View style={styles.row}>
          <View style={{ flex: 2, marginRight: 8 }}>
            <Input
              label="Quantity"
              value={quantity}
              onChangeText={(val) => setQuantity(val.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 800"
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

        <Input
          label="Price (₹ per unit)"
          value={price}
          onChangeText={(val) => setPrice(val.replace(/[^0-9.]/g, ''))}
          placeholder="e.g. 32"
          keyboardType="numeric"
        />

        <Input label="Farm Pickup Location" value={location} onChangeText={setLocation} placeholder="e.g. Chikballapur" />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Input
              label="Shelf Life (Hours)"
              value={shelfLife}
              onChangeText={(val) => setShelfLife(val.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 48"
              keyboardType="numeric"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Select
              label="Storage Condition"
              value={storage}
              options={[
                { label: 'Ambient Shade', value: 'Ambient Shade' },
                { label: 'Ventilated Crate', value: 'Ventilated Crate' },
                { label: 'Cold Chamber', value: 'Cold Chamber' },
              ]}
              onValueChange={setStorage}
            />
          </View>
        </View>

        <Input
          label="Description / Comments (Optional)"
          value={description}
          onChangeText={setDescription}
          placeholder="Describe quality, post-harvest treatment, etc."
          multiline
          numberOfLines={3}
        />

        <Button title="List Produce" onPress={handleSubmit} loading={loading} style={{ marginTop: 12 }} />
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
